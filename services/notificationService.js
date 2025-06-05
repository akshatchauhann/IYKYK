const transporter = require("../config/mailConfig");

const FROM_NAME = "Your Company Name";
const FROM_EMAIL = process.env.EMAIL_USER;

// General-purpose sendMail function
const sendEmail = async ({ to, subject, html }) => {
  const mailOptions = {
    from: `"${FROM_NAME}" <${FROM_EMAIL}>`,
    to,
    subject,
    html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("📧 Email sent:", info.response);
    return { success: true };
  } catch (error) {
    console.error("❌ Failed to send email:", error.message);
    return { success: false, error: error.message };
  }
};

// 📨 Send order confirmation
const sendOrderConfirmation = async (to, order) => {
  const html = `
    <h2>Thanks for your order, ${order.userName || "customer"}!</h2>
    <p>Your order <strong>#${order._id}</strong> has been received.</p>
    <p>Total: ₹${order.total}</p>
    <p>Status: ${order.status}</p>
    <p>We will notify you once it's shipped.</p>
  `;

  return await sendEmail({
    to,
    subject: "Order Confirmation – Your Order with Us",
    html,
  });
};

// 📨 Send contact form reply
const sendContactReply = async (to, name) => {
  const html = `
    <p>Dear ${name},</p>
    <p>Thanks for contacting us. We’ve received your message and our team will get back to you shortly.</p>
    <p>— Support Team</p>
  `;

  return await sendEmail({
    to,
    subject: "Thanks for contacting us!",
    html,
  });
};

// 📨 Send password reset email
const sendPasswordReset = async (to, resetLink) => {
  const html = `
    <h3>Password Reset</h3>
    <p>Click the following link to reset your password:</p>
    <a href="${resetLink}">${resetLink}</a>
    <p>If you didn't request this, you can ignore this email.</p>
  `;

  return await sendEmail({
    to,
    subject: "Reset your password",
    html,
  });
};

module.exports = {
  sendEmail,
  sendOrderConfirmation,
  sendContactReply,
  sendPasswordReset,
};
