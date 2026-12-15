<div align="center">

# ⚙️ Express 5 CRUD API & Node.js Internals

**RESTful Express 5 user management API with native `fs` persistence, Node.js internals study, and ready-to-run Postman collection.**

![Node.js](https://img.shields.io/badge/Node.js-Runtime-0B1120?style=flat-square&logo=nodedotjs&logoColor=339933)
![Express 5](https://img.shields.io/badge/Express-5.x-0B1120?style=flat-square&logo=express&logoColor=FFFFFF)
![JavaScript](https://img.shields.io/badge/JavaScript-ES-0B1120?style=flat-square&logo=javascript&logoColor=F7DF1E)
![Postman](https://img.shields.io/badge/Postman-Collection%20Included-0B1120?style=flat-square&logo=postman&logoColor=FF6C37)

</div>

---

## 📦 What's Inside

- **`Part 1 - Node Internals/`** — Deep-dive answers & concepts covering Node.js runtime architecture and internals.
- **`Part 2 - Express CRUD/`** — Modular Express 5 server backed by `users.json` using Node's native `fs` module:
  - `server.js` — Main Express application & route wiring
  - `helpers.js` — File-system read/write helpers for `users.json`
  - `Q1_addUser.js` — Create a new user
  - `Q2_updateUser.js` — Update an existing user
  - `Q3_deleteUser.js` — Delete a user by ID
  - `Q4_getUserByName.js` — Query user by name
  - `Q5_getAllUsers.js` — List all users
  - `Q6_filterUsersByAge.js` — Filter users by minimum age
  - `Q7_getUserById.js` — Retrieve a single user by ID
- **`Assignment3.postman_collection.json`** — Import directly into Postman to test every API endpoint.
- **`bonus.js`** — Algorithmic problem-solving bonus solution.

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run the Express 5 server
npm start
```

Import `Assignment3.postman_collection.json` into **Postman** to exercise all CRUD endpoints against the local server.
