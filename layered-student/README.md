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


# 1. Clone repository
git clone [your-repo-url]

# 2. Install dependencies
npm install

# 3. Run server
npm start

# 4. Test API
# Open browser: http://localhost:3000

## 📝 API Endpoints
## 1. Get /api/students

<img width="843" height="977" alt="Screenshot 2569-01-13 at 20 12 31" src="https://github.com/user-attachments/assets/4ec9fd75-deb6-43d4-964b-61f9c2c2d4d6" />



## 2. GET /api/students/:id

<img width="853" height="640" alt="Screenshot 2569-01-13 at 19 38 00" src="https://github.com/user-attachments/assets/7cb4a8bc-dfa9-41bb-a830-9032cde621ec" />

## 3. POST /api/students

<img width="850" height="646" alt="Screenshot 2569-01-13 at 19 39 28" src="https://github.com/user-attachments/assets/a5d76667-8ac2-4cb7-bb7f-09f2d8d128ea" />

## 4. PUT /api/students/:id

<img width="850" height="637" alt="Screenshot 2569-01-13 at 19 49 40" src="https://github.com/user-attachments/assets/c4824ec7-e713-4d2a-bac2-abfe28cc9a76" />


## 5. PATCH /api/students/:id/gpa

<img width="852" height="639" alt="Screenshot 2569-01-13 at 19 55 59" src="https://github.com/user-attachments/assets/9b5459d7-9e6d-4555-a776-43af90c8ec25" />


## 6. PATCH /api/students/:id/status

<img width="845" height="641" alt="Screenshot 2569-01-13 at 19 57 16" src="https://github.com/user-attachments/assets/ca516b11-8940-4eae-bf6d-90aa8fa63847" />


## 7. DELETE /api/students/:id

<img width="840" height="590" alt="Screenshot 2569-01-13 at 20 14 49" src="https://github.com/user-attachments/assets/e71777c2-049e-4754-9202-26146930e357" />


<img width="1464" height="849" alt="Screenshot 2569-01-13 at 20 47 25" src="https://github.com/user-attachments/assets/1e38c08d-475d-44ac-a8d4-8cb47f6c07dd" />


