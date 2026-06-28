const express = require("express");

const app = express();

app.use(express.json());

const port = 3000;

const students = [
    {
        id : "1",
        name : "guru",
        class : 2,
        sec : 'A'
    },
    {
        id : "2",
        name : "Sai",
        class : 2,
        sec : 'A',
    },

    {
        id : "3",
        name : "shan",
        class : 3,
        sec : 'B',
    }
];

app.get("/", (req, res) => {  // '/' root rout
    res.send("welcome to student api services");
});

app.get("/students", (req, res) => {
    res.json(students);
})

app.get("/students/:id", (req, res) => {
    const id = req.params.id;

    const student = students.find((student) => student.id === id);
    res.status(200).json(student);
});


app.post("/students", (req, res) => {
    const newStudent = req.body;

    students.push(newStudent); //push method

    res.status(201).json({
        message : "Student added sucessfully",
        student : newStudent
    });
});

app.post("/students", (req, res) => { //post method
    console.log(req.body);
    res.send("Recived");
});

app.delete("/students", (req, res) => {   ///delete method
    console.log("Student deleted successfully");
    
    const newStduent = req.body;
    students.push(newStudent);

    res.status(200).json({
        message : "Student record deleted",
        student : newStudent
    })
})

app.listen(port , () => {
    console.log(`server is running at port ${port}`);
});
