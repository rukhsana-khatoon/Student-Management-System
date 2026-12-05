const express = require('express');
const router = express.Router();

const {
    addStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} = require('../controllers/studentController');

const {
    authMiddleware,
    adminMiddleware
} = require('../middleware/authMiddleware');

router.post('/', authMiddleware, adminMiddleware, addStudent);
router.put('/:id', authMiddleware, adminMiddleware, updateStudent);
router.delete('/:id', authMiddleware, adminMiddleware, deleteStudent);

router.get('/', authMiddleware, getAllStudents);
router.get('/:id', authMiddleware, getStudentById);

module.exports = router;