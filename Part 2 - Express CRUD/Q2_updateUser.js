const { readUsers, writeUsers } = require("./helpers");

// Q2: PATCH /user/:id — Update an existing user's name, age, or email by ID
async function updateUser(req, res, next) {
  try {
    const id = Number(req.params.id);
    const { name, age, email } = req.body || {};

    const users = await readUsers();
    const userIndex = users.findIndex((u) => Number(u.id) === id);

    if (userIndex === -1) {
      return res.status(404).json({ message: "User ID not found." });
    }

    if (email !== undefined) {
      const duplicateEmail = users.some(
        (u, idx) =>
          idx !== userIndex &&
          u.email.toLowerCase() === String(email).toLowerCase()
      );
      if (duplicateEmail) {
        return res.status(409).json({ message: "Email already exists." });
      }
    }

    const updatedFields = [];

    if (name !== undefined) {
      users[userIndex].name = String(name);
      updatedFields.push("name");
    }
    if (age !== undefined) {
      users[userIndex].age = Number(age);
      updatedFields.push("age");
    }
    if (email !== undefined) {
      users[userIndex].email = String(email);
      updatedFields.push("email");
    }

    if (updatedFields.length === 0) {
      return res
        .status(400)
        .json({ message: "Please provide name, age, or email to update." });
    }

    await writeUsers(users);

    return res.status(200).json({
      message: `User ${updatedFields.join(", ")} updated successfully.`,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = updateUser;
