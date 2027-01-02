
const mongoose = require('mongoose');

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/collegeDB');

    console.log("MongoDB Connected!");

    const studentSchema = new mongoose.Schema({
        name: String,
        age: Number,
        branch: String
    });

    const Student = mongoose.model('Student', studentSchema);

    const student1 = new Student({
        name: "Shruti",
        age: 21,
        branch: "AI & DS"
    });

    await student1.save();

    console.log("Student saved successfully!");

    await mongoose.disconnect();
}

main().catch(console.error);
