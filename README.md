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
