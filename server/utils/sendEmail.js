const nodemailer = require("nodemailer");

const sendEmail = async (email, otp) => {

    try {

        const transporter = nodemailer.createTransport({

            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Quiz Platform OTP Verification",
            html: `
                <h2>Email Verification</h2>
                <p>Your OTP is:</p>
                <h1>${otp}</h1>
            `
        };
        await transporter.sendMail(mailOptions);
        console.log("Email Sent");
    } catch(error) {
        console.log(error);
    }
};

module.exports = sendEmail;