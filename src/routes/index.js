const express = require('express')
const db = require('../config/db')

const router = express.Router();

router.get('/student', async(req, res) => {
    try {
        const [rows] = await db.query('select * from student;');
        if(rows.length === 0){
            res.status(404).json({ message: 'Student not found'});
        }
        res.status(200).json({ message: 'Student retrieved succcessfully', rows});
    } catch (err) {
        res.status(500).json({ message: 'Internal server error ', err})
    }
});


router.post('/', async(req, res) => {
    try {
        const [insert] = await db.query('INSERT INTO student(fistname, lastname, age, gender) VALUES (?,?,?,?)', [req.body.fistname, req.body.lastname, req.body.age, req.body.gender]);
        res.status(201).json({ message: 'Student created successfully', insert});
    } catch (err) {
        res.status(400).json({ message: 'Bad request', err});
    }
})
router.get('/student/:id', async(req, res) => {
    try {
        const [rows] = await db.query('select * from student;');
        if(rows.length === 0){
            res.status(404).json({ message: 'Student not found'});
        }
        res.status(200).json({ message: 'Student retrieved succcessfully', rows});
    } catch (err) {
        res.status(500).json({ message: 'Internal server error ', err})
    }
});
router.put('/student/:id',async(req,res)=>{
    const {fistname, lastname, age,gender} = req.body;
      try {
        const [updatestudent] = await db.query('UPDATE student SET fistname=?, lastname=?, age=?, gender=? WHERE studentid=?',[fistname, lastname, age,gender,req.params.id]);
        res.status(201).json({ message: 'Student updated successfully', updatestudent});
    } catch (err) {
        res.status(400).json({ message: 'Bad request', err});
    }
});

router.delete('/student/:id',async(req,res)=>{
      try {
        const [deletestudent] = await db.query('DELETE FROM student WHERE studentid=?',[req.params.id]);
        res.status(200).json({ message: 'Student created successfully', deletestudent});
    } catch (err) {
        res.status(400).json({ message: 'Bad request', err});
    }
});

module.exports = router;