use("CrudDb")

db.createCollection("courses")

// db.courses.insertOne({
//     name: "Shruti Webdev course",
//     price: 0,
//     assignemnts: 12,
//     projects: 45
// })

// db.courses.insertMany([{
//     name: "Shruti Webdev course",
//     price: 0,
//     assignments: 12,
//     projects: 45
// },
//     {
//         name: "Java Programming",
//         price: 499,
//         assignments: 20,
//         projects: 10
//     },
//     {
//         name: "Python Programming",
//         price: 299,
//         assignments: 15,
//         projects: 8
//     },
//     {
//         name: "Data Structures and Algorithms",
//         price: 599,
//         assignments: 30,
//         projects: 12
//     },
//     {
//         name: "Machine Learning",
//         price: 999,
//         assignments: 25,
//         projects: 15
//     },
//     {
//         name: "Data Science",
//         price: 799,
//         assignments: 18,
//         projects: 10
//     },
//     {
//         name: "Artificial Intelligence",
//         price: 1299,
//         assignments: 22,
//         projects: 14
//     },
//     {
//         name: "MongoDB and Express.js",
//         price: 499,
//         assignments: 16,
//         projects: 7
//     },
//     {
//         name: "React JS",
//         price: 699,
//         assignments: 20,
//         projects: 9
//     },
//     {
//         name: "Node.js",
//         price: 599,
//         assignments: 18,
//         projects: 8
//     },
//     {
//         name: "Cloud Computing",
//         price: 899,
//         assignments: 15,
//         projects: 6
//     },
//     {
//         name: "Generative AI",
//         price: 1499,
//         assignments: 28,
//         projects: 12
//     }])

let a = db.courses.find({ price: 0 })
console.log(a)

console.log(a.count())