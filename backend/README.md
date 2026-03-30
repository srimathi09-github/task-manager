# TaskFlow API 🚀

## 📌 Overview

TaskFlow is a scalable backend system with authentication and task management APIs built using Node.js, Express, and MongoDB.

---

## 🛠 Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* bcrypt (Password Hashing)

---

## 🔐 Authentication Flow

1. User registers with hashed password
2. User logs in and receives JWT token
3. Token used to access protected routes

---

## 📡 API Endpoints

### Auth

* POST /api/v1/auth/register
* POST /api/v1/auth/login

### Tasks (Protected)

* GET /api/v1/tasks
* POST /api/v1/tasks
* PUT /api/v1/tasks/:id
* DELETE /api/v1/tasks/:id

---

## 🗄 Database Schema

### User

* name
* email
* password
* role

### Task

* title
* completed
* user (reference)

---

## ⚙️ Setup Instructions

```bash
cd backend
npm install
npm run dev
```

---

## 🔒 Security

* Password hashing (bcrypt)
* JWT authentication
* Input validation

---

## 🚀 Scalability Notes

* Can be scaled using microservices
* Add Redis for caching
* Use load balancers for high traffic
* Database indexing improves performance

---

## 🧪 API Testing

Tested using Thunder Client / Postman

---

## 👨‍💻 Author

Sri
