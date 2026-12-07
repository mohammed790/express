const { readUsers } = require("./helpers");

// Q5: GET /user — Get all users from users.json
async function getAllUsers(req, res, next) {
  try {
    const users = await readUsers();
    return res.status(200).json(users);
  } catch (err) {
    next(err);
  }
}

module.exports = getAllUsers;
