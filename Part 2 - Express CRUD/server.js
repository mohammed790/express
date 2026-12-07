const express = require("express");

const addUser = require("./Q1_addUser");
const updateUser = require("./Q2_updateUser");
const deleteUser = require("./Q3_deleteUser");
const getUserByName = require("./Q4_getUserByName");
const getAllUsers = require("./Q5_getAllUsers");
const filterUsersByAge = require("./Q6_filterUsersByAge");
const getUserById = require("./Q7_getUserById");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// CRUD Routes (specific routes registered before /user/:id)
app.post("/user", addUser);                   // Q1: Add User
app.patch("/user/:id", updateUser);           // Q2: Update User
app.delete("/user{/:id}", deleteUser);        // Q3: Delete User (param or body)
app.get("/user/getByName", getUserByName);    // Q4: Get User by Name
app.get("/user/filter", filterUsersByAge);    // Q6: Filter Users by Minimum Age
app.get("/user", getAllUsers);                // Q5: Get All Users
app.get("/user/:id", getUserById);            // Q7: Get User by ID

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error." });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
