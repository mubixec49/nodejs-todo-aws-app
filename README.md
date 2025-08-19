# **Node.js To-Do App (Deployed on AWS Fargate)**

A simple **Node.js To-Do application** that demonstrates how to build a backend API and deploy it to **AWS Fargate**.

---

## 🚀 Features

* Create and manage to-do items
* Built using **Node.js**
* Containerized with **Docker**
* Deployed on **AWS ECS Fargate**

---

## 📂 Project Structure

```
├── store/              # To-Do data (JSON storage)  
├── index.js            # Main application entry point  
├── package.json        # Dependencies and scripts  
├── Dockerfile          # Container configuration  
├── .gitignore          # Ignored files  
└── README.md           # Project documentation  
```

---

## ⚙️ Prerequisites

Make sure you have installed:

* [Node.js](https://nodejs.org/)
* [npm](https://www.npmjs.com/)

---

## ▶️ Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/nodejs-todo-app.git
   cd nodejs-todo-app
   ```

2. Install dependencies (if required):

   ```bash
   npm install
   ```

3. Start the app:

   ```bash
   node index.js
   ```

4. Open your browser or API client at:

   ```
   http://localhost:3000
   ```

---

## 📌 API Endpoints

### 1️⃣ Get All Pending To-Dos

```http
GET http://localhost:3000/todos?showPending=1
```

**Response Example**

```json
[
  { "id": 1, "name": "Learn Node.js", "completed": false },
  { "id": 2, "name": "Deploy to AWS", "completed": false }
]
```

---

### 2️⃣ Mark a To-Do as Complete

```http
PUT http://localhost:3000/todos/1/complete
```

**Response Example**

```json
{ "id": 1, "name": "Learn Node.js", "completed": true }
```

---

### 3️⃣ Add a New To-Do

```http
POST http://localhost:3000/todos
Content-Type: application/json
```

**Request Body**

```json
{ "name": "test 2" }
```

**Response Example**

```json
{ "id": 3, "name": "test 2", "completed": false }
```

---

## ☁️ Deployment on AWS

The detailed deployment steps (Dockerizing, pushing to ECR, running on AWS ECS Fargate) are documented in **`todojsapp.docx`** included in this project.

---

## 📝 Notes

* Credentials are managed via `.env` file and excluded from version control.
* This is a **learning/demo project** created while following a free Udemy course on Node.js + AWS Fargate, thisis the link udemy.com/course/free-create-a-node-js-backend-app-and-host-it-on-aws/learn/lecture/24075138?start=0.

---

## 📌 Next Steps

* Add authentication
* Connect to a database (DynamoDB / MongoDB)
* Add a frontend

---

**diagram (architecture flow)** showing *Local Node.js → Docker → ECR → ECS Fargate*
<img width="1536" height="1024" alt="image" src="https://github.com/user-attachments/assets/5414a578-5220-412b-b3f6-d8c153544d38" />

