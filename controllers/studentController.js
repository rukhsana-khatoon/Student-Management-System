
const Student = require('../models/Student');

const addStudent = async(req,res)=>{
    try{
        const student = await Student.create(req.body);
        res.status(201).json({message:'Student added', student});
    }catch(err){
        res.status(500).json({error: err.message});
    }
};

const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            message: "All students fetched successfully",
            totalStudents: students.length,
            students: students
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching students",
            error: error.message
        });
    }
};


const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student fetched successfully",
            student: student
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching student",
            error: error.message
        });
    }
};


const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            student: student
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating student",
            error: error.message
        });
    }
};


// Delete Student
const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully",
            student: student
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting student",
            error: error.message
        });
    }
};

module.exports = { addStudent, 
    getAllStudents, 
    getStudentById,
    updateStudent,
    deleteStudent
};
