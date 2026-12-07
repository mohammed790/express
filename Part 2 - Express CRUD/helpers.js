const fs = require("node:fs/promises");
const path = require("node:path");

const USERS_FILE = path.resolve(__dirname, "users.json");

// Read users directly from users.json using fs
async function readUsers() {
  try {
    const content = await fs.readFile(USERS_FILE, "utf-8");
    const trimmed = content.trim();
    return trimmed ? JSON.parse(trimmed) : [];
  } catch (err) {
    if (err.code === "ENOENT") {
      await fs.writeFile(USERS_FILE, "[]", "utf-8");
      return [];
    }
    throw err;
  }
}

// Write users directly to users.json using fs
async function writeUsers(users) {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
}

module.exports = { readUsers, writeUsers };
