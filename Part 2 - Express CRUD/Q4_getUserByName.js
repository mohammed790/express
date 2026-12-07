const { readUsers } = require("./helpers");

// Q4: GET /user/getByName?name=... — Get a user by their name
async function getUserByName(req, res, next) {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(404).json({ message: "User name not found." });
    }

    const users = await readUsers();
    const user = users.find(
      (u) => u.name.toLowerCase() === String(name).trim().toLowerCase()
    );

    if (!user) {
      return res.status(404).json({ message: "User name not found." });
    }

    return res.status(200).json(user);
  } catch (err) {
    next(err);
  }
}

module.exports = getUserByName;
