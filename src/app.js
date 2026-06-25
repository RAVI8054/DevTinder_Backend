import express from 'express';

const app = express();

import connectDb from './config/database.js';

app.post("/signup", async (req, res) => {
    const user = new User({
        firstName: req.body.firstName,
        LastName: req.body.LastName,
        emailId: req.body.emailId,
        password: req.body.password,
        age: req.body.age,
        gender: req.body.gender,
    })
    await user.save()
    res.status(201).json({ message: "User created successfully", user })
    res.send("User created successfully")
})







const startServer = async () => {
    try {
        await connectDb();
        app.listen(3000, () => {
            console.log('Server is running on port 3000 but port change may be');
        });
    } catch (error) {
        console.error('Error starting server:', error);
    }
};

startServer();