# Student Management System - Architecture Documentation

## 📊 PART 1: C1 Context Diagram
แสดงภาพรวมการทำงานของระบบจัดการนักศึกษาและผู้ที่เกี่ยวข้อง

\`\`\`
┌─────────────────────────────────────────────────────┐
│                                                     │
│                    System User                      │
│          (เจ้าหน้าที่ทะเบียน, อาจารย์, แอดมิน)               │
│                                                     │
└────────────┬────────────────────────────────────────┘
             │
             │ HTTP/JSON
             │ (จัดการข้อมูลนักศึกษา)
             │
             ▼
┌─────────────────────────────────────────────────────┐
│                                                     │
│            Student Management System                │
│                                                     │
│  • จัดการข้อมูลนักศึกษา (CRUD)                          │
│  • คำนวณสถิติ (GPA เฉลี่ย, จำนวนสถานะต่างๆ)             │
│  • กรองข้อมูลตาม Major และ Status                    │
│                                                     │
└────────────┬────────────────────────────────────────┘
             │
             │ SQL Queries
             │
             ▼
┌─────────────────────────────────────────────────────┐
│                                                     │
│               SQLite Database                       │
│                (students.db)                        │
│                                                     │
└─────────────────────────────────────────────────────┘
\`\`\`

---

## 🏗️ PART 2: C2 Container Diagram (Layered Architecture)
แสดงโครงสร้างภายในระบบที่แบ่งออกเป็น 3 ชั้น (3-Tier Architecture) เพื่อแยกส่วนหน้าที่รับผิดชอบ (Separation of Concerns)

\`\`\`
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT (Postman / Browser)               │
└────────────┬────────────────────────────────────────────────────┘
             │
             │ HTTP/JSON (GET, POST, PUT, PATCH, DELETE)
             │
             ▼
╔════════════════════════════════════════════════════════════════╗
║                   STUDENT MANAGEMENT SYSTEM                    ║
║                     (Node.js / Express.js)                     ║
╠════════════════════════════════════════════════════════════════╣
║                                                                ║
║  ┌───────────────────────────────────────────────────────────┐ ║
║  │           📋 PRESENTATION LAYER (Layer 1)                  │ ║
║  │                                                           │ ║
║  │  • Routes      (studentRoutes.js)                          │ ║
║  │  • Controllers (studentController.js)                      │ ║
║  │  • Middlewares (errorHandler.js)                          │ ║
║  └──────────────────────┬────────────────────────────────────┘ ║
║                         │                                      ║
║                         ▼                                      ║
║  ┌───────────────────────────────────────────────────────────┐ ║
║  │           🧠 BUSINESS LOGIC LAYER (Layer 2)                │ ║
║  │                                                           │ ║
║  │  • Services    (studentService.js)                         │ ║
║  │  • Validators  (studentValidator.js)                       │ ║
║  │                                                           │ ║
║  │  Business Rules:                                          │ ║
║  │    ✓ ตรวจสอบรหัสนักศึกษา (10 หลัก)                           │ ║
║  │    ✓ ตรวจสอบช่วง GPA (0.0 - 4.0)                          │ ║
║  │    ✓ ห้ามลบนักศึกษาที่มีสถานะ active                        │ ║
║  │    ✓ ห้ามเปลี่ยนสถานะนักศึกษาที่เป็น withdrawn               │ ║
║  └──────────────────────┬────────────────────────────────────┘ ║
║                         │                                      ║
║                         ▼                                      ║
║  ┌───────────────────────────────────────────────────────────┐ ║
║  │           💾 DATA ACCESS LAYER (Layer 3)                   │ ║
║  │                                                           │ ║
║  │  • Repositories (studentRepository.js)                    │ ║
║  │  • Database     (connection.js)                           │ ║
║  └──────────────────────┬────────────────────────────────────┘ ║
║                         │                                      ║
╚═════════════════════════╪══════════════════════════════════════╝
                          │ SQL Commands
                          ▼
              ┌─────────────────────────┐
              │     SQLite Database     │
              │      (students.db)      │
              └─────────────────────────┘
\`\`\`

---

## 📝 PART 3: Layer Responsibilities

### 1. Presentation Layer
- **หน้าที่:** รับ HTTP Request จากภายนอก, แกะข้อมูลจาก Request (Body/Params), เรียกใช้ Service และส่ง HTTP Response กลับไปหา Client
- **ไฟล์สำคัญ:** `studentRoutes.js`, `studentController.js`, `errorHandler.js`

### 2. Business Logic Layer
- **หน้าที่:** ตรวจสอบความถูกต้องของข้อมูล (Validation) ตามกฎเกณฑ์ที่กำหนด, ประมวลผลข้อมูล (Calculations) เช่น การหาค่า GPA เฉลี่ย และตัดสินใจการทำงานตาม Business Rules
- **ไฟล์สำคัญ:** `studentService.js`, `studentValidator.js`

### 3. Data Access Layer
- **หน้าที่:** ติดต่อกับฐานข้อมูลโดยตรงผ่านคำสั่ง SQL (CRUD), จัดการการเชื่อมต่อ (Connection) และส่งคืนข้อมูลดิบ (Raw Data) กลับขึ้นไปยังชั้นบน
- **ไฟล์สำคัญ:** `studentRepository.js`, `connection.js`

---

## 🔄 PART 4: Data Flow (ตัวอย่างการทำงาน)

### **กรณี: ลบข้อมูลนักศึกษา (DELETE Student)**

1. **Client:** ส่งคำขอ `DELETE /api/students/1`
2. **Presentation Layer:** `Controller` รับ Request -> ดึง ID ออกมา -> เรียก `studentService.deleteStudent(id)`
3. **Business Logic Layer:** `Service` ตรวจสอบสถานะนักศึกษาจาก Database 
   - ⚠️ **Rule:** หากสถานะเป็น 'active' -> โยน Error ทันที (ห้ามลบ)
   - ✅ หากผ่านเงื่อนไข -> เรียก `studentRepository.delete(id)`
4. **Data Access Layer:** `Repository` รันคำสั่ง SQL: `DELETE FROM students WHERE id = ?`
5. **Database:** ลบข้อมูลในไฟล์ `students.db` และตอบกลับว่าสำเร็จ
6. **Result:** ระบบส่ง Response `200 OK` กลับไปแจ้ง Client ว่าลบสำเร็จ