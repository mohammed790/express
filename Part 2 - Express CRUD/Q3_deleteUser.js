const { readUsers, writeUsers } = require("./helpers");

// Q3: DELETE /user{/:id} — Delete a user by ID from optional param or request body
async function deleteUser(req, res, next) {
  try {
    const rawId = req.params.id ?? req.body?.id;
    const id = Number(rawId);

    if (rawId === undefined || Number.isNaN(id)) {
      return res.status(404).json({ message: "User ID not found." });
    }

    const users = await readUsers();
    const userIndex = users.findIndex((u) => Number(u.id) === id);

    if (userIndex === -1) {
      return res.status(404).json({ message: "User ID not found." });
    }

    users.splice(userIndex, 1);
    await writeUsers(users);

    return res.status(200).json({ message: "User deleted successfully." });
  } catch (err) {
    next(err);
  }
}

module.exports = deleteUser;
