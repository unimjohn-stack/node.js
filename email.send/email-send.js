const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "user@gmail.com",
        pass: "password",
    },
});

const mailOptions = {
    from: "user@gmail.com",
    to: "receiver@gmail.com",
    subject: "Node Test Email",
    text: "Sent using nodemailer",
}

transporter.sendMail(mailOptions, (err, info) => {
    if (err) {
        console.log("Error:", err)
    } else {
        console.log("Email sent", info.response);
    }
});