<h1 align="center">✈️ Travel Booking System (MERN-style)</h1>

<p align="center">
🌍 A full-stack Travel Booking System built with React, Node.js, Express, and MySQL  
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-blue?style=for-the-badge&logo=react">
  <img src="https://img.shields.io/badge/Node.js-Backend-green?style=for-the-badge&logo=node.js">
  <img src="https://img.shields.io/badge/Express.js-API-black?style=for-the-badge&logo=express">
  <img src="https://img.shields.io/badge/MySQL-Database-orange?style=for-the-badge&logo=mysql">
</p>

---

## 📖 About The Project

The **Travel Booking System** is a full-stack web application that allows users to explore destinations, view travel packages, and book trips بسهولة.

It is developed using **React for frontend**, **Node.js & Express for backend**, and **MySQL as the database**.

---

## ✨ Features

✔️ User Registration & Login
✔️ Browse Travel Packages
✔️ View Package Details
✔️ Book Trips Online
✔️ Admin Panel for Managing Packages
✔️ REST API Integration
✔️ Responsive UI

---

## 🛠️ Tech Stack

| Layer    | Technology          |
| -------- | ------------------- |
| Frontend | React.js            |
| Backend  | Node.js, Express.js |
| Database | MySQL               |
| API Type | REST API            |

---

## 📸 Screenshots

### 🏝️ Home Page

<p align="center">
  <img src="screenshots/home.png" width="700">
</p>

### 📦 Packages Page

<p align="center">
  <img src="screenshots/packages.png" width="700">
</p>

### 🧾 Booking Page

<p align="center">
  <img src="screenshots/booking.png" width="700">
</p>

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/travel-booking-system.git
cd travel-booking-system
```

---

## 🔹 Backend Setup (Node.js)

```bash
cd backend
npm install
```

Create `.env` file:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=travel_db
PORT=5000
```

Run backend:

```bash
npm start
```

---

## 🔹 Frontend Setup (React)

```bash
cd frontend
npm install
npm start
```

---

## 🗄️ Database Setup

1. Open phpMyAdmin / MySQL
2. Create database:

```sql
travel_db
```

3. Import:

```text
database.sql
```

---

## 🔑 Default Login

| Role  | Username | Password |
| ----- | -------- | -------- |
| Admin | admin    | admin123 |

---

## 📌 API Endpoints (Sample)

* `POST /api/auth/login` → User login
* `GET /api/packages` → Get all packages
* `POST /api/bookings` → Create booking

---

## 📌 Future Improvements

💳 Payment Gateway Integration
⭐ Reviews & Ratings
📍 Google Maps Integration
🔐 JWT Authentication
📱 Mobile Responsive Enhancements

---

## 🧠 What I Learned

* Full-stack development using React & Node.js
* REST API design
* Database integration with MySQL
* Authentication & state management

---

## 👨‍💻 Author

**Sasan**
🎓 Undergraduate IT Student
💻 Full Stack Developer

---

## 🌟 Support

If you like this project, give it a ⭐ on GitHub 🚀
