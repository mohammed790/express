const { readUsers, writeUsers } = require("./helpers");

// Q1: POST /user — Add a new user to users.json (unique email check)
async function addUser(req, res, next) {
  try {
    const { name, age, email } = req.body || {};

    if (!name || age === undefined || !email) {
      return res
        .status(400)
        .json({ message: "name, age, and email are required." });
    }

    const users = await readUsers();
    const emailExists = users.some(
      (u) => u.email.toLowerCase() === String(email).toLowerCase()
    );

    if (emailExists) {
      return res.status(409).json({ message: "Email already exists." });
    }

    const nextId =
      users.length > 0 ? Math.max(...users.map((u) => Number(u.id))) + 1 : 1;

    const newUser = {
      id: nextId,
      name: String(name),
      age: Number(age),
      email: String(email),
    };

    users.push(newUser);
    await writeUsers(users);

    return res.status(201).json({ message: "User added successfully." });
  } catch (err) {
    next(err);
  }
}

module.exports = addUser;
