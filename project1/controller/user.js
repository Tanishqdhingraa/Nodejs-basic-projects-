const User = require('../models/users'); // ✅ Capital U

async function handleGetalluser(req, res) {
    const alldbusers = await User.find({});
    return res.json(alldbusers);
}

async function handlegetuserbyId(req, res) {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    return res.json(user);
}

async function handleupdateuserbyid(req, res) {
    await User.findByIdAndUpdate(req.params.id, { lastname: "changed" });
    return res.json({ status: "Successfully updated" });
}

async function handledeleteuserbyid(req, res) {
    await User.findByIdAndDelete(req.params.id);
    return res.json({ status: "Deleted" });
}

async function handlecreatenewuser(req, res) {
    const body = req.body;

    if (!body.firstname || !body.lastname || !body.email) {
        return res.status(400).json({ msg: "Please fill all required fields (firstname, lastname, email)" });
    }

    try {
        const result = await User.create({
            firstname: body.firstname,
            lastname: body.lastname,
            email: body.email,
            jobRole: body.jobRole
        });

        console.log("result:", result);
        return res.status(201).json({ msg: "Successfully created user", user: result._id });

    } catch (err) {
        console.error("Error creating user:", err);
        return res.status(500).json({ msg: "Server error", error: err.message });
    }
}

module.exports = {
    handleGetalluser,
    handlegetuserbyId,
    handleupdateuserbyid,
    handledeleteuserbyid,
    handlecreatenewuser,
};
