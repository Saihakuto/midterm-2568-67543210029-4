# Student Management System - Layered Architecture

## 📋 Project Information
- **Student Name:** [นายทวีชัย ทิใจ]
- **Student ID:** [67543210029-4]
- **Course:** ENGSE207 Software Architecture
- **Version:** Midterm Practical Exam v2

## 🏗️ Architecture Style
ระบบนี้ใช้สถาปัตยกรรมแบบ **Layered Architecture (3-tier)** เพื่อแยกส่วนการทำงานให้ชัดเจนและง่ายต่อการบำรุงรักษา

## 📂 Project Structure
- `src/presentation`: จัดการส่วนรับ-ส่งข้อมูล HTTP (Routes, Controllers, Middlewares)
- `src/business`: จัดการ Logic ของระบบและการตรวจสอบข้อมูล (Services, Validators)
- `src/data`: จัดการการเข้าถึงข้อมูลและฐานข้อมูล (Repositories, Database Connection)
- `server.js`: จุดเริ่มต้นของแอปพลิเคชัน (Entry Point)

## 🎯 Refactoring Summary

### ปัญหาของ Monolithic (เดิม):
1. **Tight Coupling:** โค้ดปนกันระหว่าง Logic และ Data Access ทำให้แก้ไขยาก
2. **Maintenance Hell:** ไฟล์เดียวมีขนาดใหญ่เกินไป (450+ บรรทัด)
3. **Hard to Test:** การเขียน Automated Test ทำได้ยากเพราะฟังก์ชันไม่แยกส่วน
4. **Collaboration:** นักพัฒนาทำงานพร้อมกันได้ยาก เกิด Code Conflict บ่อย

### วิธีแก้ไขด้วย Layered Architecture:
1. **Separation of Concerns:** แยก Logic, Data, และ Presentation ออกจากกัน
2. **Modular Code:** แบ่งเป็นไฟล์ย่อยตามหน้าที่ ทำให้โค้ดอ่านง่ายและจัดการง่าย
3. **Centralized Error Handling:** ใช้ Middleware จัดการ Error จากทุก Layer ในที่เดียว

### ประโยชน์ที่ได้รับ:
1. ทีมสามารถแยกกันพัฒนาแต่ละ Layer ได้ (Parallel Development)
2. ง่ายต่อการทำ Unit Testing ในส่วน Business Logic
3. สามารถเปลี่ยน Database หรือ UI ได้โดยไม่กระทบ Logic หลัก (Flexibility)

## 🚀 How to Run

```bash
# 1. Clone repository
git clone [your-repo-url]

# 2. Install dependencies
npm install

# 3. Run server
npm start

# 4. Test API
# Open browser: http://localhost:3000
\`\`\`

## 📝 API Endpoints
## 1. Get /api/students



## 2. GET /api/students/:id



## 4. PUT /api/students/:id



## 5. PATCH /api/students/:id/gpa



## 6. PATCH /api/students/:id/status



## 7. DELETE /api/students/:id
