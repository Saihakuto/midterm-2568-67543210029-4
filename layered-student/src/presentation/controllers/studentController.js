// src/presentation/controllers/studentController.js
const studentService = require('../../business/services/studentService');

class StudentController {
    // TODO: Implement getAllStudents
    async getAllStudents(req, res, next) {
    try {
        const { major, status } = req.query; // รับค่า filter จาก query string
        
        // 1. ต้องเรียก studentService และใส่ await เพื่อรอข้อมูล
        const result = await studentService.getAllStudents(major, status); 
        
        // 2. ต้องส่งข้อมูลกลับไปด้วย res.json() เพื่อให้ Postman หยุดโหลด
        res.json(result); 
        
    } catch (error) {
        next(error); // ส่ง error ไปยัง errorHandler middleware
    }
}

    // TODO: Implement getStudentById
    async getStudentById(req, res, next) {
        try {
            const { id } = req.params;
            const student = await studentService.getStudentById(id);
            if (!student) {
            return res.status(404).json({ message: 'Student not found' });
            }
            res.json(student);
        } catch (error) {
            next(error);
        }
    }

    // TODO: Implement createStudent
    async createStudent(req, res, next) {
        try {
            const studentData = req.body;
            const newStudent = await studentService.createStudent(studentData);
            res.status(201).json(newStudent);
        } catch (error) {
            next(error);
        }
    }

    // TODO: Implement updateStudent
    async updateStudent(req, res, next) {
        try {
            const { id } = req.params;
            const studentData = req.body;
            const updatedStudent = await studentService.updateStudent(id, studentData);
            if (!updatedStudent) {
                return res.status(404).json({ message: 'Student not found' });
            }
            res.json(updatedStudent);
        } catch (error) {
            next(error);
        }
    }

    // TODO: Implement updateGPA
    async updateGPA(req, res, next) {
        try {
            const { id } = req.params;
            const { gpa } = req.body;
            const updatedStudent = await studentService.updateGPA(id, gpa);
            if (!updatedStudent) {
                return res.status(404).json({ message: 'Student not found' });
            }
            res.json(updatedStudent);
        } catch (error) {
            next(error);
        }
    }

    // TODO: Implement updateStatus
    async updateStatus(req, res, next) {
        try {
            const { id } = req.params;
            const { status } = req.body;
            const updatedStudent = await studentService.updateStatus(id, status);
            if (!updatedStudent) {
                return res.status(404).json({ message: 'Student not found' });
            }
            res.json(updatedStudent);
        } catch (error) {
            next(error);
        }
    }

    // TODO: Implement deleteStudent
    async deleteStudent(req, res, next) {
        try {
            const { id } = req.params;
            const deletedStudent = await studentService.deleteStudent(id);
            if (!deletedStudent) {
                return res.status(404).json({ message: 'Student not found' });
            }
            res.json({ message: 'Student deleted successfully' });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new StudentController();