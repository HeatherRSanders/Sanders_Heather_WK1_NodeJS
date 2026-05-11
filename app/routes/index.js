const express = require('express');
const router = express.Router();


// in-memory storage
let students = [
    { id: 1, name: 'John' },
    { id: 2, name: 'Heather' }
];

//GET all http://localhost:3000/students

router.get('/', (req, res) => {
    res.status(200).json(students);
});


//get by id http://localhost:3000/students/id
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);
    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }
    res.status(200).json(student);
});

//post ALL http://localhost:3000/students
router.post('/', (req, res) => {
    const newStudent = {id: students.length +1, name: req.body.name};
    students.push(newStudent);

    res.status(201).json({ message: 'Student created', student: newStudent });
});

//PUT by id http://localhost:3000/students/id
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);
    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }
    student.name = req.body.name;
    res.status(200).json({ message: 'Student updated', student });
});

//DELETE by id http://localhost:3000/students/id
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex(s => s.id === id);
    if (index === -1) {
        return res.status(404).json({ message: 'Student not found' });
    }
    students.splice(index, 1);
    res.status(200).json({ message: 'Student deleted' });
});

module.exports = router;