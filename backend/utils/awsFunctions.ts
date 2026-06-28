import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Ensure public/uploads directory exists
const uploadDir = path.join(process.cwd(), 'public', 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '_' + uniqueSuffix + path.extname(file.originalname));
    }
});

const localUpload = multer({
    storage: storage,
    limits: {
        fileSize: 1024 * 1024 * 10 // 10MB limit
    }
});

// Middleware wrapper to run multer and inject location parameter for compatibility with legacy S3 controller logic
const makeLocalUploadMiddleware = (multerInstance: any) => {
    return (req: any, res: any, next: any) => {
        multerInstance(req, res, (err: any) => {
            if (err) {
                return next(err);
            }
            if (req.file) {
                req.file.location = `/public/uploads/${req.file.filename}`;
            }
            next();
        });
    };
};

export const uploadAvatar = {
    single: (fieldname: string) => makeLocalUploadMiddleware(localUpload.single(fieldname))
};

export const uploadPost = {
    single: (fieldname: string) => makeLocalUploadMiddleware(localUpload.single(fieldname))
};

export const deleteFile = async (fileuri: string): Promise<any> => {
    if (!fileuri) return;
    
    // Support deleting local uploaded files
    if (fileuri.startsWith('/public/')) {
        const filePath = path.join(process.cwd(), fileuri);
        try {
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        } catch (err) {
            console.error("Failed to delete local file:", err);
        }
    }
};
