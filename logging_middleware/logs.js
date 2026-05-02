require("dotenv").config();
const axios = require("axios");
const LOG_URL = "http://20.207.122.201/evaluation-service/logs";
async function Log(stack, level, pkg, message) {
  try {
    await axios.post(
      LOG_URL,
      { stack,
        level,
        package: pkg,
        message,
        timestamp: new Date().toISOString()
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.LOG_TOKEN}`
        }
      }
    );
  }
   catch (e) {
    console.error("Logging failed:", e);
  }
}

module.exports = Log;