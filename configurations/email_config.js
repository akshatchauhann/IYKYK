const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail", // e.g., Gmail, Outlook, Mailgun, etc.
  auth: {
    user: process.env.EMAIL_USER, // Your email address
    pass: process.env.EMAIL_PASSWORD, // App password or SMTP password
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.error(" Email transport error:", error);
  } else {
    console.log("mail transport ready to send messages");
  }
});

module.exports = transporter;
