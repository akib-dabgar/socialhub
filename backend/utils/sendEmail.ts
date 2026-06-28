import sgMail from '@sendgrid/mail';

if (process.env.SENDGRID_API_KEY) {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

interface EmailOptions {
    email: string;
    templateId: string;
    data: Record<string, any>;
}

const sendEmail = async (options: EmailOptions): Promise<void> => {
    if (!process.env.SENDGRID_MAIL) {
        throw new Error("SENDGRID_MAIL environment variable is missing");
    }

    const msg = {
        to: options.email,
        from: process.env.SENDGRID_MAIL,
        templateId: options.templateId,
        dynamicTemplateData: options.data,
    };
    
    try {
        await sgMail.send(msg);
        console.log('Email Sent');
    } catch (error) {
        console.error(error);
    }
};

export = sendEmail;
