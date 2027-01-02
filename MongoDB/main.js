import mongoose from "mongoose";
import express from "express";
import { Todo } from "./models/Todo.js";

let conn = await mongoose.connect("mongodb://127.0.0.1:27017/mongodb")
const app = express();
const port = 3000;

app.get('/', async (req, res) => {
    const todo = new Todo({
        title: "Learn MongoDB",
        decs: "Learn how to use MongoDB with Node.js",
        isDone: false
    });
    await todo.save()
    res.send('Hello World!');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});