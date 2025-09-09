const express = require('express');
const app = express();
const {connectDB} = require('./config/database');
const {User} = require('./model/user');

app.use(express.json());



app.use("/adduser", async(req,res)=>{
    try {
        const data = req.body;
        const user = await User(data);
        await user.save();
        res.send({
            message : 'user added successfully',
            data: user
        })
    } catch (error) {
        res.status(400).send({
            message: "failed to add user",
            error : error.message
        })    }
})

app.use('/editUser/:id', async (req,res)=>{
    try {
        const data = req.body;
        const id = req.params.id;
    const user = await User.findByIdAndUpdate(id, data, {new: true, runValidators: true});
 res.status(200).send({message: "User updated successfully",data: user});
    } catch (error) {
        res.status(400).send({message: "Failed to update user", error: error.message});
    }
})



connectDB().then(() => {
    console.log('Connected to the Database !');

    app.listen(3000, () => {
        console.log('Server is running on port 3000')
    })
}).catch((error) => {
    console.log('Database not connected', error);
});