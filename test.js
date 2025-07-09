require('dotenv').config();
const { google } = require("googleapis");

const oauth2Client = new google.auth.OAuth2(
  process.env.EMAIL_CLIENT_ID,
  process.env.EMAIL_CLIENT_SECRET,
  "https://developers.google.com/oauthplayground"
);

console.log("🔐 Using refresh token:", process.env.EMAIL_REFRESH_TOKEN);

oauth2Client.setCredentials({
  refresh_token: process.env.EMAIL_REFRESH_TOKEN,
});

oauth2Client.getAccessToken()
  .then((res) => {
    console.log("✅ Access Token:", res.token);
  })
  .catch((err) => {
    console.error("❌ Token fetch failed:", err.message);
  });
