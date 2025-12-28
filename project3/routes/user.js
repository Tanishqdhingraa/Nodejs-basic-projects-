const {Router} = require('express');
const User = require('../models/user')
const router = Router();

const {createTokenforuser} = require('../services/authenication')
 
router.get("/signin", (req ,res)=>{
    return res.render("signin");
})

router.get("/signup", (req ,res)=>{
    return res.render("signup");
})

router.post("/signin", async (req, res) => {
    try {
        const { email, password } = req.body;
        const token = await User.matchPasswordAndGenerateToken(email, password); // fixed case

        console.log("token", token);

        return res.cookie("token", token).redirect('/');
    } catch (err) {
        return res.render('signin',{
            error:"Incorrect email or password "
        })
    }
});



// POST route for user signup
router.post("/signup", async (req, res) => {
    try {
        // Destructure data from request body
        const { fullname, email, password } = req.body;

        // Create a new user document in MongoDB
         await User.create({
            fullname,
            email,
            password,
        });

       
        return res.redirect("/");
    } catch (err) {

        console.error(err);
        return res.status(500).send("Signup failed");
    }
});


module.exports = router;