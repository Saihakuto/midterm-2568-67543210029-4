const studentRepository = require('../../data/repositories/studentRepository');
const studentValidator = require('../validators/studentValidator');

class StudentService {
    async getAllStudents(major = null, status = null) {
        const students = await studentRepository.findAll(major, status);
        
        // คำนวณสถิติ
        const active = students.filter(s => s.status === 'active').length;
        const graduated = students.filter(s => s.status === 'graduated').length;
        const suspended = students.filter(s => s.status === 'suspended').length;
        const total = students.length;
        const avgGPA = total > 0 
            ? parseFloat((students.reduce((sum, s) => sum + s.gpa, 0) / total).toFixed(2))
            : 0;

        return { students, statistics: { active, graduated, suspended, total, averageGPA: avgGPA } };
    }

    async getStudentById(id) {
        const numId = studentValidator.validateId(id);
        const student = await studentRepository.findById(numId);
        if (!student) throw new Error('Student not found');
        return student;
    }

    async createStudent(studentData) {
        studentValidator.validateStudentData(studentData);
        studentValidator.validateStudentCode(studentData.student_code);
        studentValidator.validateEmail(studentData.email);
        studentValidator.validateMajor(studentData.major);
        return await studentRepository.create(studentData);
    }

    async updateStudent(id, studentData) {
        const numId = studentValidator.validateId(id);
        await this.getStudentById(numId); // เช็คว่ามีตัวตนไหม
        studentValidator.validateStudentData(studentData);
        studentValidator.validateMajor(studentData.major);
        await studentRepository.update(numId, studentData);
        return await studentRepository.findById(numId);
    }

    async updateGPA(id, gpa) {
        const numId = studentValidator.validateId(id);
        studentValidator.validateGPA(gpa);
        await this.getStudentById(numId);
        await studentRepository.updateGPA(numId, gpa);
        return await studentRepository.findById(numId);
    }

    async updateStatus(id, status) {
        const numId = studentValidator.validateId(id);
        studentValidator.validateStatus(status);
        const student = await this.getStudentById(numId);
        
        if (student.status === 'withdrawn') {
            throw new Error('Cannot change status of withdrawn student');
        }
        
        await studentRepository.updateStatus(numId, status);
        return await studentRepository.findById(numId);
    }

    async deleteStudent(id) {
        const numId = studentValidator.validateId(id);
        const student = await this.getStudentById(numId);
        
        if (student.status === 'active') {
            throw new Error('Cannot delete active student. Change status first.');
        }
        
        return await studentRepository.delete(numId);
    }
}

module.exports = new StudentService();