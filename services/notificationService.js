// ✅ SendGrid-based mailing setup (same functionalities retained)
const nodemailer = require("nodemailer");

const FROM_NAME = process.env.FROM_NAME;
const FROM_EMAIL = process.env.FROM_EMAIL;

// 📬 Create and return a transporter using SendGrid
const transporter = nodemailer.createTransport({
  service: "SendGrid",
  auth: {
    user: "apikey", // SendGrid uses 'apikey' as the user
    pass: process.env.SENDGRID_API_KEY,
  },
});

// 📩 Generic reusable mail function
const sendEmail = async ({ to, subject, html }) => {
  try {
    const mailOptions = {
      from: `"${FROM_NAME}" <${FROM_EMAIL}>`,
      to,
      subject,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("📧 Email sent:", info.response);
    return { success: true };
  } catch (error) {
    console.error("❌ Failed to send email:", error.message);
    return { success: false, error: error.message };
  }
};

// 🧾 Order confirmation email
const sendOrderConfirmation = async (to, order) => {
  const html = `
    <h2>Thank you for your order, ${order.userName || "Customer"}!</h2>
    <p>Your order <strong>#${
      order._id
    }</strong> has been received and is being processed.</p>
    <ul>
      <li><strong>Total:</strong> ₹${order.totalAmount}</li>
      <li><strong>Status:</strong> ${order.status || "pending"}</li>
    </ul>
    <p>We'll notify you once your order is shipped. Thank you for shopping with <strong>Gurugram Gallery of Art</strong>! 🎨</p>
  `;

  return await sendEmail({
    to,
    subject: "🧾 Order Confirmation – Your Order with Gurugram Gallery of Art",
    html,
  });
};

// 📬 Contact form acknowledgment
const sendContactReply = async (to, name) => {
  const html = `
    <p>Hi ${name},</p>
    <p>Thank you for reaching out to us. We’ve received your message and will respond as soon as possible.</p>
    <p>Warm regards,<br><strong>Your Company Support Team</strong></p>
  `;

  return await sendEmail({
    to,
    subject: "🤝 Thanks for contacting us!",
    html,
  });
};

// 🔐 Password reset email
const sendPasswordReset = async (to, resetLink) => {
  const html = `
    <h3>Reset Your Password</h3>
    <p>Click the link below to reset your password:</p>
    <p><a href="${resetLink}" target="_blank">${resetLink}</a></p>
    <p>This link will expire in 10 minutes. If you didn’t request a reset, you can safely ignore this email.</p>
  `;

  return await sendEmail({
    to,
    subject: "🔐 Password Reset Request",
    html,
  });
};

// 📩 OTP email
const sendOtpEmail = async (to, otp) => {
  const html = `
    <h2>Your Verification Code</h2>
    <p>Use the following OTP to verify your email address:</p>
    <h3>${otp}</h3>
    <p>This OTP is valid for 10 minutes. Do not share it with anyone.</p>
  `;

  return await sendEmail({
    to,
    subject: "🔑 Verify Your Email – OTP Code",
    html,
  });
};

// 💳 Payment confirmation email
const paymentConfirmation = async (to, order) => {
  const html = `
    <h2>🎉 Payment Successful!</h2>
    <p>Hi ${order.userName || "Customer"},</p>
    <p>Your payment for <strong>Order #${
      order._id
    }</strong> has been successfully received.</p>
    <ul>
      <li><strong>Total Paid:</strong> ₹${order.totalAmount}</li>
      <li><strong>Payment Method:</strong> ${order.paymentMethod}</li>
      <li><strong>Status:</strong> ${order.paymentStatus}</li>
      <li><strong>Order Date:</strong> ${new Date(
        order.createdAt
      ).toLocaleString()}</li>
    </ul>
    <p>We'll notify you once your order is shipped.</p>
    <p>Thank you for shopping with <strong>Gurguram Gallery of Art</strong>! 🙏</p>
  `;

  return await sendEmail({
    to,
    subject: "✅ Payment Confirmation – Gurguram Gallery of Art Order",
    html,
  });
};

module.exports = {
  sendEmail,
  sendOrderConfirmation,
  sendContactReply,
  sendPasswordReset,
  sendOtpEmail,
  paymentConfirmation,
};
