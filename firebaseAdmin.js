// backend/firebase.js
const admin = require("firebase-admin");
const serviceAccount = require("./kalaswati-01-firebase-adminsdk.json");

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

module.exports = admin;
