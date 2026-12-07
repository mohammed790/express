const { readUsers } = require("./helpers");

// Q7: GET /user/:id — Get a user by ID
async function getUserById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const users = await readUsers();
    const user = users.find((u) => Number(u.id) === id);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json(user);
  } catch (err) {
    next(err);
  }
}

module.exports = getUserById;
