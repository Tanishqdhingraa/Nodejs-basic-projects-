const express = require("express");



const userRouter = require("./routes/user");
const { logresponse } = require('./middleware');
const { connectmongodb } = require('./connection');
// const User = require('./models/user.model'); // Only if you actually need it here


const app = express();
const port = 8000;

// CONNECT TO MONGO
connectmongodb('mongodb://127.0.0.1:27017/youtube-app-1')
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection failed:", err));

// MIDDLEWARE
app.use(express.urlencoded({ extended: false }));
app.use(logresponse("log.txt"));


// ROUTES
app.use("/api/user", userRouter);

// SERVER
app.listen(port, () => {
  console.log(`Server is running at port number: ${port}`);
});














// const port = 8000;
// // const users = require("./data.json");

// const fs = require("fs");
// const { type } = require("os");
// const { log } = require("console");
// const userRouter = require("./routes/user");
// const {logresponse} = require ('./middleware');
// const {connectmongodb} = require('./connection');
// const User = require('./routes/user'); // or some other path

// const app = express();

// // CONNECTION 
// connectmongodb('mongodb://127.0.0.1:27017/youtube-app-1');


// // MIDDLEWARE 
// app.use(express.urlencoded({ extended: false }));
// // MIDDLEWARE 1: Logging to file
// router.use(logresponse("log.txt"));

// // app.use((req , res , next)=> {
// //     console.log("hello from middleware 1");
// //     req.myusername = "Tanishq dhingra.dev"
// //     next();
// // })



// // // MIDDLEWARE 2: Example logging
// // router.use((req, res, next) => {
// //     console.log("hello from middleware 2", req.myusername);
// //     //db query 
// //     next();
// // })



// // users.push({ ...body, id: users.length });
// // fs.writeFile('./data.json', JSON.stringify(users), (err, data) => {
// //     return res.status(201).json({ status: "pending" });
// // })


// // ROUTER 

// app.use("/user",userRouter);


// app.listen(port, () => {
//     console.log(`Server is running at port number: ${port}`);
// });


// // app.post("/api/users", (req , res)=> {
// //     // TODO
// //     return res.json({status: "pending"});
// // })

// // app.path("/api/users" , (req , res)=> {
// //     // TODO
// //     return res.json({status: "pending"});
// // })

// // app.delete("/api/users" , (req , res)=> {
// //     // TODO
// //     return res.json({status: "pending"});
// // })
