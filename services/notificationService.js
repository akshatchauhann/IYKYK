const nodemailer = require("nodemailer");
const { google } = require("googleapis");
const { loadTokens, saveTokens } = require("../utils/tokenStore");

const OAuth2 = google.auth.OAuth2;

// 🔧 Environment-based credentials
const {
  EMAIL_CLIENT_ID,
  EMAIL_CLIENT_SECRET,
  EMAIL_REFRESH_TOKEN,
  EMAIL_USER,
} = process.env;

const oauth2Client = new OAuth2(
  EMAIL_CLIENT_ID,
  EMAIL_CLIENT_SECRET,
  "https://developers.google.com/oauthplayground"
);

// Load persisted tokens (fallback to .env if needed)
const savedTokens = loadTokens();
oauth2Client.setCredentials({
  refresh_token: savedTokens?.refresh_token || EMAIL_REFRESH_TOKEN,
});

const FROM_NAME = "Gurugram Gallery of Art";
const FROM_EMAIL = EMAIL_USER;

// 📬 Create and return a transporter with a valid access token
const createTransporter = async () => {
  try {
    const accessTokenResponse = await oauth2Client.getAccessToken();

    // Save rotated refresh token if provided by Google
    const latestTokens = oauth2Client.credentials;

    if (
      latestTokens.refresh_token &&
      latestTokens.refresh_token !== savedTokens?.refresh_token
    ) {
      console.log("🔁 Refresh token has rotated. Updating stored token.");
      saveTokens({
        refresh_token: latestTokens.refresh_token,
        access_token: latestTokens.access_token,
        expiry_date: latestTokens.expiry_date,
      });
    }

    return nodemailer.createTransport({
      service: "gmail",
      auth: {
        type: "OAuth2",
        user: EMAIL_USER,
        clientId: EMAIL_CLIENT_ID,
        clientSecret: EMAIL_CLIENT_SECRET,
        refreshToken: latestTokens.refresh_token || EMAIL_REFRESH_TOKEN,
        accessToken: accessTokenResponse.token,
      },
    });
  } catch (err) {
    console.error("⚠️ Failed to create transporter:", err.message);
    throw new Error("Unable to authenticate with mail server");
  }
};

// 📩 Generic reusable mail function
const sendEmail = async ({ to, subject, html }) => {
  try {
    const transporter = await createTransporter();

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
    <h2>Thank you for your order, ${order.userName || "customer"}!</h2>
    <p>Your order <strong>#${
      order._id
    }</strong> has been received and is being processed.</p>
    <ul>
      <li><strong>Total:</strong> ₹${order.total}</li>
      <li><strong>Status:</strong> ${order.status}</li>
    </ul>
    <p>We'll notify you once your order is shipped. Thank you for shopping with us!</p>
  `;

  return await sendEmail({
    to,
    subject: "🧾 Order Confirmation – Your Order with Us",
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

    <p>Thank you for shopping with <strong>Kalaswati</strong>! 🙏</p>
  `;

  return await sendEmail({
    to,
    subject: "✅ Payment Confirmation – Kalaswati Order",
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
