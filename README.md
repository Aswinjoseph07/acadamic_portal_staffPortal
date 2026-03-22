A full-stack academic management system that allows staff to manage student academic data and enables students to access their academic information through a mobile application.

The system consists of a React Native mobile application for students, a React web portal for staff, and a Spring Boot REST API with a MySQL database.

Staff Portal Features

Student Management
Add new students
Edit student details
Delete student records
Filter students by academic year (1st, 2nd, 3rd, 4th year)

Student details include:

Student Name
Register Number
Department
Academic Year
Phone Number
Father Name
Father Phone Number
Mother Name
Username
Password (hashed using BCrypt)
Attendance Management

Staff can record hourly attendance for students.

Features:

7 academic hours per day
Subject-wise attendance
Automatic attendance percentage calculation

Attendance Formula:

Attendance % = (Total Present Hours / Total Conducted Hours) × 100
Circular Management

Staff can create academic announcements such as:

Holiday notices
Exam updates
Fee reminders
Academic announcements

Circulars can be sent to:

A specific student
A specific year
All students
Timetable Management

Staff can create and update class schedules.

Each day contains 7 periods with assigned subjects.

Students can view the timetable in the mobile application.

Fee Management

Staff can manage student fee records.

Fields include:

Total Fee
Paid Fee
Balance Fee

Students can view their fee payment status through the mobile app.