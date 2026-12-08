# ALCAS — Automated Lecturer Consultation and Appointment Scheduler

## Abstract

### 1. Background
This project focuses on the development of a full-stack Automated Lecturer Consultation and Appointment Scheduler (ALCAS) designed to streamline academic consultations within a university environment. As student enrollment grows and academic schedules become increasingly complex, coordinating consultation sessions through manual methods such as ad-hoc emails, messaging apps, or physical office sign-up sheets becomes inefficient and prone to scheduling conflicts. To address these challenges, ALCAS integrates Angular for the frontend and Spring Boot for the backend with a MySQL relational database to deliver a centralized, responsive, and role-based web application supporting students, lecturers, and administrators.

### 2. Problem Statement
Students and lecturers frequently face difficulties in identifying mutually available consultation times, avoiding clashes with regular class schedules, and tracking appointment approvals or reschedules. Without a unified scheduling platform, consultation coordination becomes fragmented, resulting in double bookings, missed appointments, delayed responses, and unnecessary administrative overhead. ALCAS addresses the need for a structured, reliable, and automated web-based system capable of managing real-time availability, detecting schedule conflicts, and centralizing academic consultation workflows.

### 3. Main Objective
The main objective of this project is to design and develop a role-based Automated Lecturer Consultation and Appointment Scheduler (ALCAS) using Angular, Spring Boot, and MySQL that supports core consultation operations—including lecturer search, real-time slot management, smart conflict detection, appointment booking and rescheduling, and automated email and in-app notifications. Additionally, the project aims to validate functional correctness and system usability through structured User Acceptance Testing (UAT) and System Usability Scale (SUS) evaluations with target university users.

### 4. Methodology
The system follows a structured full-stack development methodology. Angular and TypeScript are used to build a responsive Single Page Application (SPA) with modular components, role-based dashboards (Student, Lecturer, and Administrator), and dark mode support. Spring Boot is employed to develop RESTful APIs handling business logic, smart scheduling conflict detection, and automated notification services, while MySQL provides relational data persistence. Following implementation, ALCAS was evaluated with 15 target participants (11 students, 2 lecturers, and 2 administrators) using task-based User Acceptance Testing (UAT), the 10-item System Usability Scale (SUS), and open-ended qualitative feedback.

### 5. Result
The final outcome is a fully functional full-stack academic consultation management web application. In empirical field testing ($N = 15$), ALCAS achieved a **100.0% task completion rate** across all 84 role-based UAT task attempts and a mean **SUS score of 74.00 out of 100** (exceeding the standard 68.0 usability benchmark and classified as **"Good"** usability). Qualitative feedback confirmed strong user satisfaction with the smart scheduling engine, automatic class-time conflict blocking, real-time approval tracking, and role-specific dashboards, while identifying valuable enhancements such as UUM portal timetable integration and external WhatsApp reminders for future iterations.

### 6. Conclusion
In conclusion, ALCAS demonstrates the successful design, implementation, and validation of an automated consultation scheduling platform tailored for higher education. By integrating Angular, Spring Boot, and MySQL with smart conflict detection and automated notifications, the system provides a scalable, reliable, and user-friendly alternative to manual appointment coordination while establishing a solid foundation for future campus-wide integration.

---

## Key Features
* **Role-Based Dashboards:** Dedicated portals and workflows for **Students**, **Lecturers**, and **Administrators**.
* **Smart Scheduling & Conflict Detection:** Real-time availability display with automatic class-time blocking to prevent overlapping bookings.
* **Consultation Lifecycle Management:** End-to-end slot creation, booking requests, lecturer approval/rejection tracking, and guided rescheduling.
* **Automated Notifications:** Instant email and in-app alerts for booking updates and schedule changes.
* **Modern UI/UX:** Clean, responsive interface featuring *My Schedule* views, record tracking, and dark mode support.

## Tech Stack
* **Frontend:** Angular, TypeScript, HTML5, CSS3
* **Backend:** Java, Spring Boot (RESTful APIs)
* **Database:** MySQL
* **Tools & Testing:** Git, GitHub, Postman

## Links for Docker Images
* **Docker Image (Backend)**:
* **Docker Image (Frontend)**:

## Instructions on how to run Docker.
Step 1: Clone the repository to your local machine.
```
git clone 
```

Step 2: Open your terminal or IDE (e.g., IntelliJ IDEA).

Step 3: Navigate to the backend directory.
```
cd backend
```

Step 4: Stop and remove any existing containers to avoid port conflicts.
```
docker-compose down
```

Step 5:Package the Spring Boot application (skipping tests for a faster build).
```
mvn clean package -DskipTests
```

Step 6: Return to the root directory.
```
cd ..
```

Step 7: Build and start both the frontend and backend services.
```
docker-compose up --build -d
```

Step 8: Access the Application In Local.

Frontend:
```
http://localhost:80
```

Backend: 
``` 
http://localhost:8080
```

## Link for Cloud Deployment
Frontend: 
```
https://alcas-frontend.onrender.com/login
```

Default General Admin - Email:
```
admin.test@example.com

```
Password:
```
Admin123!
```

## Screenshots

|  Page | Output |
|---------------|----------------|
| Login | <img width="959" height="498" alt="loginpage" src="https://github.com/user-attachments/assets/0e61a134-4709-4e57-8a14-e87b6b001a18" /> |
| Create Account (Student Only) | <img width="946" height="500" alt="image" src="https://github.com/user-attachments/assets/50275a8f-194e-4e7c-8242-69714f1b46eb" /> |
| Forgot Password | <img width="959" height="497" alt="image" src="https://github.com/user-attachments/assets/a2dd2b3e-885e-48eb-9ed2-22eda63e79e7" /> |

### Admin Control Panel

|  Page | Output |
|---------------|----------------|
| Admin Overview | <img width="948" height="498" alt="image" src="https://github.com/user-attachments/assets/90c9fc19-a938-4e46-9cb3-ba4a681f6d7d" /> |
| User Management | <img width="948" height="495" alt="image" src="https://github.com/user-attachments/assets/a9fc5d56-67d7-48de-a56d-1c785942fa06" /> |
| Consultation Logs | <img width="947" height="501" alt="image" src="https://github.com/user-attachments/assets/a3c92a12-5d4b-40b9-ac89-6f1c2ccc034e" /> |
| Attendance Tracking | <img width="948" height="497" alt="image" src="https://github.com/user-attachments/assets/b85bb244-f878-4953-a868-6594eced170e" /> |
| Analytics & Report | <img width="949" height="498" alt="image" src="https://github.com/user-attachments/assets/3810bdbe-69af-4318-8cf6-cbed292cff35" /> |
| Annoucements | <img width="947" height="500" alt="image" src="https://github.com/user-attachments/assets/cd7f281b-be7c-42b8-9167-5c504f9b0426" /> |
| System Settings | <img width="948" height="497" alt="image" src="https://github.com/user-attachments/assets/ec8326ca-12db-4bcc-bca5-5a0c0f515142" /> |

### Lecturer Page

|  Page | Output |
|---------------|----------------|
| Lecturer Dashboard | <img width="947" height="498" alt="image" src="https://github.com/user-attachments/assets/08a14aa2-7f7e-475e-a250-82173652ef47" /> |
| Lecturer Schedule | <img width="959" height="498" alt="image" src="https://github.com/user-attachments/assets/a05c307e-1ecd-4b16-9535-e1273008b445" /> |
| Manage Appointments | <img width="948" height="498" alt="image" src="https://github.com/user-attachments/assets/9df4d489-d447-40ad-9cbf-b6cb420a87a2" /> |
| Consultation History | <img width="959" height="498" alt="image" src="https://github.com/user-attachments/assets/b96eba7c-9abb-4eac-b082-e7246a1a8c33" /> |
| Profile | <img width="948" height="500" alt="image" src="https://github.com/user-attachments/assets/b6c73959-8e7d-4de9-b88b-13eacb934255" /> |

### Student Page

|  Page | Output |
|---------------|----------------|
| Student Schedule | <img width="949" height="501" alt="image" src="https://github.com/user-attachments/assets/fac5662e-7b9a-4e9e-b588-9b67d9c2299d" />  |
| Book Session | <img width="948" height="498" alt="image" src="https://github.com/user-attachments/assets/ca0a5ed2-b732-4ccc-840b-390ce96dec8a" /> |
| My Appointment | <img width="959" height="500" alt="image" src="https://github.com/user-attachments/assets/8ca675b3-7026-47ec-9023-2c7f34742c81" /> |
| Settings | <img width="950" height="497" alt="image" src="https://github.com/user-attachments/assets/98d5524e-11f2-4539-851a-654d5b0b3a8b" /> |


