// tokenStore.js
const fs = require("fs");
const path = "./mailTokens.json";

// Load stored tokens
exports.loadTokens = () => {
  try {
    if (fs.existsSync(path)) {
      return JSON.parse(fs.readFileSync(path, "utf-8"));
    }
  } catch (err) {
    console.error("❌ Failed to read tokens:", err.message);
  }
  return null;
};

// Save updated tokens
exports.saveTokens = (tokens) => {
  try {
    fs.writeFileSync(path, JSON.stringify(tokens, null, 2));
  } catch (err) {
    console.error("❌ Failed to write tokens:", err.message);
  }
};
