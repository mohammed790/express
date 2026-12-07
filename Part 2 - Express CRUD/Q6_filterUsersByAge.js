const { readUsers } = require("./helpers");

// Q6: GET /user/filter?minAge=... — Filter users by minimum age
async function filterUsersByAge(req, res, next) {
  try {
    const minAge = Number(req.query.minAge);

    if (req.query.minAge === undefined || Number.isNaN(minAge)) {
      return res
        .status(400)
        .json({ message: "Valid minAge query parameter is required." });
    }

    const users = await readUsers();
    const filteredUsers = users.filter((u) => Number(u.age) >= minAge);

    if (filteredUsers.length === 0) {
      return res.status(404).json({ message: "no user found" });
    }

    return res.status(200).json(filteredUsers);
  } catch (err) {
    next(err);
  }
}

module.exports = filterUsersByAge;
