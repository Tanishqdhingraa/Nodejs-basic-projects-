const express = require("express");
// const fs = require("fs");

const {
  handleGetalluser,
  handlegetuserbyId,
  handleupdateuserbyid,
  handledeleteuserbyid,
  handlecreatenewuser
} = require('../controller/user'); // 🔥 Failing here

const router = express.Router();

// ROUTES

// GET all users and POST new user
router
  .route("/")
  .get(handleGetalluser)
  .post(handlecreatenewuser);

// DYNAMIC ROUTES: GET, PATCH, DELETE user by ID
router
  .route("/:id")
  .get(handlegetuserbyId)
  .patch(handleupdateuserbyid)
  .delete(handledeleteuserbyid);

module.exports = router;
































// const express = require("express");
// const fs = require("fs");
// const User = require("./path/to/UserModel"); // ✅ Make sure to import your Mongoose model
// const { handleGetalluser,
//     handlegetuserbyId,
//     handleupdateuserbyid,
//     handledeleteuserbyid,
//     handlecreatenewuser } = require('../controllers/user')
// const router = express.Router();


// // ROUTES 

// // json format 
// router.route("/")
// .get(handleGetalluser);
// .post(handlegetuserbyId);


// // router.get("/", async (req, res) => {
// //     try {
// //         const alldbusers = await User.find({});

// //         const userList = alldbusers.map(user => {
// //             return `<li>Name: ${user.firstname} ${user.lastname}, Email: ${user.email}, Job Role of employee : ${user.jobRole || "N/A"}</li>`;
// //         }).join("");

// //         const html = ``
// //             <!DOCTYPE html>
// //             <html>
// //             <head>
// //                 <title>User List</title>
// //             </head>
// //             <body>
// //                 <h1>List of Users from MongoDB</h1>
// //                 <ul>${userList}</ul>
// //             </body>
// //             </html>
// //         `;

// //         res.send(html);
// //     } catch (err) {
// //         console.error("Error fetching users:", err);
// //         res.status(500).send("Internal Server Error");
// //     }
// // });


// // DYANAMIC ROUTES 
// router
//     .route('/:id')
//     .get(async (req, res) => {
//         // const id = Number(req.params.id);
//         // const user = users.find((user) => user.id === id);
//         handlegetuserbyId

//     })
//     .patch(async (req, res) => handleupdateuserbyid)
//     .delete(async (req, res) => handledeleteuserbyid);

// // CREATE user route
// router.post("/", async (req, res) => handlecreatenewuser);

// module.exports = router;
