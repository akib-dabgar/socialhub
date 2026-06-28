const User = require('../models/userModel').default;
const Post = require('../models/postModel').default;
const Session = require('../models/sessionModel').default;
const catchAsync = require('../middlewares/catchAsync');
const sendCookie = require('../utils/sendCookie');
const ErrorHandler = require('../utils/errorHandler');
const sendEmail = require('../utils/sendEmail');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { deleteFile } = require('../utils/awsFunctions');

// Signup User
exports.signupUser = catchAsync(async (req, res, next) => {

    const { name, email, username, password } = req.body;

    const user = await User.findOne({
        $or: [{ email }, { username }]
    });
    if (user) {
        if (user.username === username) {
            return next(new ErrorHandler("Username already exists", 401));
        }
        return next(new ErrorHandler("Email already exists", 401));
    }

    const DEFAULT_AVATAR = '/public/uploads/default-avatar.png';
    const newUser = await User.create({
        name,
        email,
        username,
        password,
        avatar: req.file ? req.file.location : DEFAULT_AVATAR,
    });

    await sendCookie(newUser, 201, req, res);
});

// Login User
exports.loginUser = catchAsync(async (req, res, next) => {

    const { userId, password } = req.body;

    const user = await User.findOne({
        $or: [{ email: userId }, { username: userId }]
    }).select("+password");

    if (!user) {
        return next(new ErrorHandler("User doesn't exist", 401));
    }

    const isPasswordMatched = await user.comparePassword(password);

    if (!isPasswordMatched) {
        return next(new ErrorHandler("Password doesn't match", 401));
    }

    await sendCookie(user, 201, req, res);
});

// Logout User
exports.logoutUser = catchAsync(async (req, res, next) => {
    const { refreshToken } = req.cookies;

    if (refreshToken) {
        await Session.deleteOne({ token: refreshToken });
    }

    res.cookie('token', null, {
        expires: new Date(Date.now()),
        httpOnly: true,
    });

    res.cookie('refreshToken', null, {
        expires: new Date(Date.now()),
        httpOnly: true,
        path: '/api/v1/refresh',
    });

    res.status(200).json({
        success: true,
        message: "Logged Out",
    });
});

// Get User Details --Logged In User
exports.getAccountDetails = catchAsync(async (req, res, next) => {

    const user = await User.findById(req.user._id).populate({
        path: 'posts',
        populate: {
            path: 'postedBy'
        }
    });

    res.status(200).json({
        success: true,
        user,
    });
});

// Get User Details
exports.getUserDetails = catchAsync(async (req, res, next) => {

    const user = await User.findOne({ username: req.params.username }).populate("followers following").populate({
        path: 'posts',
        populate: {
            path: 'comments',
            populate: {
                path: 'user'
            }
        },
    }).populate({
        path: 'posts',
        populate: {
            path: 'postedBy'
        }
    }).populate({
        path: 'saved',
        populate: {
            path: 'comments',
            populate: {
                path: 'user'
            }
        },
    }).populate({
        path: 'saved',
        populate: {
            path: 'postedBy'
        }
    })

    res.status(200).json({
        success: true,
        user,
    });
});

// Get User Details By Id
exports.getUserDetailsById = catchAsync(async (req, res, next) => {

    const user = await User.findById(req.params.id)

    res.status(200).json({
        success: true,
        user,
    });
});

// Get All Users
exports.getAllUsers = catchAsync(async (req, res, next) => {

    const users = await User.find();

    const suggestedUsers = users.filter((u) => !u.followers.includes(req.user._id) && u._id.toString() !== req.user._id.toString()).slice(-5)

    res.status(200).json({
        success: true,
        users: suggestedUsers,
    });
});

// Update Password
exports.updatePassword = catchAsync(async (req, res, next) => {

    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id).select("+password");

    const isPasswordMatched = await user.comparePassword(oldPassword);

    if (!isPasswordMatched) {
        return next(new ErrorHandler("Invalid Old Password", 401));
    }

    user.password = newPassword;
    await user.save();
    await sendCookie(user, 201, req, res);
});

// Update Profile
exports.updateProfile = catchAsync(async (req, res, next) => {

    const { name, username, website, bio, email } = req.body;

    const newUserData = {
        name,
        username,
        website,
        bio,
        email,
    }

    const userExists = await User.findOne({
        $or: [{ email }, { username }]
    });
    if (userExists && userExists._id.toString() !== req.user._id.toString()) {
        return next(new ErrorHandler("User Already Exists", 404));
    }

    if (req.file) {
        const user = await User.findById(req.user._id);
        // Don't delete the default avatar
        const DEFAULT_AVATAR = '/public/uploads/default-avatar.png';
        if (user.avatar && user.avatar !== DEFAULT_AVATAR) {
            await deleteFile(user.avatar);
        }
        newUserData.avatar = req.file.location;
    }

    await User.findByIdAndUpdate(req.user._id, newUserData, {
        new: true,
        runValidators: true,
        useFindAndModify: true,
    });

    res.status(200).json({
        success: true,
    });
});

// Delete Profile ⚠️⚠️
exports.deleteProfile = catchAsync(async (req, res, next) => {

    const user = await User.findById(req.user._id);
    const posts = user.posts;
    const followers = user.followers;
    const following = user.following;
    const userId = user._id;

    // delete post & user images ⚠️⚠️

    await user.deleteOne();

    await Session.deleteMany({ user: userId });

    res.cookie('token', null, {
        expires: new Date(Date.now()),
        httpOnly: true,
    });

    res.cookie('refreshToken', null, {
        expires: new Date(Date.now()),
        httpOnly: true,
        path: '/api/v1/refresh',
    });

    for (let i = 0; i < posts.length; i++) {
        const post = await Post.findById(posts[i]);
        if (post) await post.deleteOne();
    }

    for (let i = 0; i < followers.length; i++) {
        const follower = await User.findById(followers[i]);

        const index = follower.following.indexOf(userId);
        follower.following.splice(index, 1);
        await follower.save();
    }

    for (let i = 0; i < following.length; i++) {
        const follows = await User.findById(following[i]);

        const index = follows.followers.indexOf(userId);
        follows.followers.splice(index, 1);
        await follows.save();
    }

    res.status(200).json({
        success: true,
        message: "Profile Deleted"
    });
});

// Follow | Unfollow User
exports.followUser = catchAsync(async (req, res, next) => {

    const userToFollow = await User.findById(req.params.id);
    const loggedInUser = await User.findById(req.user._id);

    if (!userToFollow) {
        return next(new ErrorHandler("User Not Found", 404));
    }

    if (loggedInUser.following.includes(userToFollow._id)) {

        const followingIndex = loggedInUser.following.indexOf(userToFollow._id);
        const followerIndex = userToFollow.followers.indexOf(loggedInUser._id);

        loggedInUser.following.splice(followingIndex, 1);
        userToFollow.followers.splice(followerIndex, 1);

        await loggedInUser.save();
        await userToFollow.save();

        return res.status(200).json({
            success: true,
            message: "User Unfollowed"
        });
    } else {
        loggedInUser.following.push(userToFollow._id);
        userToFollow.followers.push(loggedInUser._id);
        await loggedInUser.save();
        await userToFollow.save();

        res.status(200).json({
            success: true,
            message: "User Followed",
        });
    }
});

// Forgot Password
exports.forgotPassword = catchAsync(async (req, res, next) => {

    const user = await User.findOne({ email: req.body.email });

    if (!user) {
        return next(new ErrorHandler("User Not Found", 404));
    }

    const resetPasswordToken = await user.getResetPasswordToken()

    await user.save();

    const resetPasswordUrl = `https://${req.get("host")}/password/reset/${resetPasswordToken}`;

    try {
        await sendEmail({
            email: user.email,
            templateId: process.env.SENDGRID_RESET_TEMPLATEID,
            data: {
                reset_url: resetPasswordUrl
            }
        });

        res.status(200).json({
            success: true,
            message: `Email sent to ${user.email}`,
        });

    } catch (error) {
        user.resetPasswordToken = undefined;
        user.resetPasswordExpiry = undefined;

        await user.save({ validateBeforeSave: false });
        return next(new ErrorHandler(error.message, 500));
    }
});

// Reset Password
exports.resetPassword = catchAsync(async (req, res, next) => {

    const resetPasswordToken = crypto.createHash("sha256").update(req.params.token).digest("hex");

    const user = await User.findOne({
        resetPasswordToken,
        resetPasswordExpiry: { $gt: Date.now() }
    });

    if (!user) {
        return next(new ErrorHandler("User Not Found", 404));
    }

    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpiry = undefined;

    await user.save();
    await sendCookie(user, 200, req, res);
});

// User Search
exports.searchUsers = catchAsync(async (req, res, next) => {

    if (req.query.keyword) {
        const users = await User.find({
            $or: [
                {
                    name: {
                        $regex: req.query.keyword,
                        $options: "i",
                    },
                },
                {
                    username: {
                        $regex: req.query.keyword,
                        $options: "i",
                    }
                }
            ]
        });

        res.status(200).json({
            success: true,
            users,
        });
    }
});

// User Search -- Atlas Search
// exports.searchUsers = catchAsync(async (req, res, next) => {

//     if (req.query.keyword) {
//         const users = await User.aggregate(
//             [
//                 {
//                     $search: {
//                         index: 'usersearch',
//                         text: {
//                             query: req.query.keyword,
//                             path: ['name', 'username'],
//                             fuzzy: {
//                                 maxEdits: 2.0
//                             }
//                         }
//                     }
//                 }
//             ]
//         )

//         res.status(200).json({
//             success: true,
//             users,
//         });
//     }
// });

// Refresh Access Token
exports.refreshAccessToken = catchAsync(async (req, res, next) => {
    const { refreshToken } = req.cookies;

    if (!refreshToken) {
        return next(new ErrorHandler("Refresh Token not found. Please log in.", 401));
    }

    let decoded;
    try {
        decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    } catch (err) {
        await Session.deleteOne({ token: refreshToken });
        return next(new ErrorHandler("Invalid or expired Refresh Token. Please log in again.", 401));
    }

    const session = await Session.findOne({ token: refreshToken });

    if (!session) {
        // Token reuse/compromise recovery: revoke all user sessions
        await Session.deleteMany({ user: decoded.id });
        
        res.cookie('token', null, {
            expires: new Date(Date.now()),
            httpOnly: true,
        });
        res.cookie('refreshToken', null, {
            expires: new Date(Date.now()),
            httpOnly: true,
            path: '/api/v1/refresh',
        });

        return next(new ErrorHandler("Session has been compromised. Please log in again.", 401));
    }

    const user = await User.findById(decoded.id);
    if (!user) {
        return next(new ErrorHandler("User not found", 401));
    }

    const newAccessToken = user.generateToken();
    const newRefreshToken = user.generateRefreshToken();

    const refreshExpiryDays = parseInt(process.env.COOKIE_EXPIRE || 7, 10);
    const expiresAt = new Date(Date.now() + refreshExpiryDays * 24 * 60 * 60 * 1000);

    session.token = newRefreshToken;
    session.expiresAt = expiresAt;
    session.ipAddress = req.ip || req.connection.remoteAddress;
    await session.save();

    const isProduction = process.env.NODE_ENV === 'production';

    const accessTokenOptions = {
        maxAge: 15 * 60 * 1000,
        httpOnly: true,
        secure: isProduction,
        sameSite: 'lax'
    };

    const refreshTokenOptions = {
        expires: expiresAt,
        httpOnly: true,
        path: '/api/v1/refresh',
        secure: isProduction,
        sameSite: 'lax'
    };

    res.status(200)
        .cookie('token', newAccessToken, accessTokenOptions)
        .cookie('refreshToken', newRefreshToken, refreshTokenOptions)
        .json({
            success: true,
            message: "Token refreshed successfully"
        });
});

// Get Active Sessions for Current User
exports.getActiveSessions = catchAsync(async (req, res, next) => {
    const sessions = await Session.find({ user: req.user._id }).sort({ updatedAt: -1 });

    const { refreshToken } = req.cookies;
    const sessionList = sessions.map(s => {
        return {
            _id: s._id,
            os: s.os,
            browser: s.browser,
            ipAddress: s.ipAddress,
            isCurrent: s.token === refreshToken,
            createdAt: s.createdAt,
            updatedAt: s.updatedAt
        };
    });

    res.status(200).json({
        success: true,
        sessions: sessionList
    });
});

// Revoke/Delete a specific session
exports.revokeSession = catchAsync(async (req, res, next) => {
    const session = await Session.findOne({ _id: req.params.id, user: req.user._id });

    if (!session) {
        return next(new ErrorHandler("Session not found", 404));
    }

    const { refreshToken } = req.cookies;
    const isCurrent = session.token === refreshToken;

    await session.remove();

    if (isCurrent) {
        res.cookie('token', null, {
            expires: new Date(Date.now()),
            httpOnly: true,
        });
        res.cookie('refreshToken', null, {
            expires: new Date(Date.now()),
            httpOnly: true,
            path: '/api/v1/refresh',
        });
    }

    res.status(200).json({
        success: true,
        message: "Session revoked successfully",
        loggedOutCurrent: isCurrent
    });
});

// Logout All Devices / Revoke All Sessions
exports.logoutAllDevices = catchAsync(async (req, res, next) => {
    await Session.deleteMany({ user: req.user._id });

    res.cookie('token', null, {
        expires: new Date(Date.now()),
        httpOnly: true,
    });
    res.cookie('refreshToken', null, {
        expires: new Date(Date.now()),
        httpOnly: true,
        path: '/api/v1/refresh',
    });

    res.status(200).json({
        success: true,
        message: "Logged out from all devices successfully"
    });
});