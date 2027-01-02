// What is the task asking?
// You need to create a webpage with a button called Generate Data.

// When the button is clicked:
// 1. Connect to the MongoDB database named company.
// 2. Clear all existing records from the employees collection.
// 3. Insert 10 new employee records.
// 4. Display a success message.
// The employee data should follow this format:
// {
//     name: "Harry",
//     salary: 45000000,
//     language: "Python",
//     city: "New York",
//     isManager: true
// }

import express from "express";
import mongoose from "mongoose";
import { Employee } from "./models/Employee.js";

const app = express();
const PORT = 3000;

await mongoose.connect("mongodb://127.0.0.1:27017/company");
console.log("MongoDB Connected Successfully");

app.use(express.static("public"));

// Generate data when button is clicked
app.post("/generate", async (req, res) => {
    try {

        // Step 1: Clear existing collection
        await Employee.deleteMany({});

        // Step 2: Create 10 employee records
        const employees = [
            {
                name: "Harry",
                salary: 45000000,
                language: "Python",
                city: "New York",
                isManager: true
            },
            {
                name: "John",
                salary: 350000,
                language: "Java",
                city: "London",
                isManager: false
            },
            {
                name: "Alice",
                salary: 500000,
                language: "JavaScript",
                city: "Paris",
                isManager: true
            },
            {
                name: "Bob",
                salary: 400000,
                language: "C++",
                city: "Mumbai",
                isManager: false
            },
            {
                name: "Charlie",
                salary: 600000,
                language: "Python",
                city: "Pune",
                isManager: true
            },
            {
                name: "David",
                salary: 300000,
                language: "Java",
                city: "Delhi",
                isManager: false
            },
            {
                name: "Emma",
                salary: 550000,
                language: "React",
                city: "New York",
                isManager: true
            },
            {
                name: "Sophia",
                salary: 450000,
                language: "Node.js",
                city: "Bangalore",
                isManager: false
            },
            {
                name: "Michael",
                salary: 700000,
                language: "Python",
                city: "London",
                isManager: true
            },
            {
                name: "Olivia",
                salary: 380000,
                language: "JavaScript",
                city: "Mumbai",
                isManager: false
            }
        ];

        // Step 3: Insert all 10 records
        await Employee.insertMany(employees);

        res.send("10 Employee records generated successfully!");

    } catch (error) {
        console.log(error);
        res.status(500).send("Error generating employee data");
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});