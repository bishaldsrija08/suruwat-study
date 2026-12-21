const nodemailer = require("nodemailer");


const mailSender = async (email, title, body) => {
    try {
        const transporter = nodemailer.createTransport({
            service: process.env.EMAIL_SERVICE,
            host: process.env.EMAIL_HOST,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD
            }
        })
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: `${email}`,
            subject: `${title}`,
            html: `${body}`
        }
        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error("Error occurred while sending email:", error);
    }
}

mailSender.mailSender = mailSender;
module.exports = mailSender;