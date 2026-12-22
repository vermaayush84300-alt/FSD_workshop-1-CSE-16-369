import express from "express";
import CORS from 'cors';

const app = express();

app.use(CORS())
app.use(express.json());
const userData = [{
    id: 101,
    name: "Abc",
    email: "cm@abes.call.in"
}];

app.get("/users", (req, res) => {
    res.status(200).json({
        massage: "welcome user the fsd class started now"
    });
});
app.get("/msg", (req, res) => {
    res.status(200).json({
        massage: "this our last class before lunch",
        userData
    });
});
app.post("/create", (req, res) => {
    const { id, name, email } = req.body;
    const newuser = { id, name, email };
    userData.push(newuser);
    res.status(201).json({
        message: "user created successfully",
        newuser
    });
});
app.put("/edit/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = userData.findIndex((u) => u.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
        message: "User updated successfully",
        updatedUser: userData[index]
    });
});

// app.delete()

app.listen(4000, () => {
    console.log("Server is running on port number 4000");
})

