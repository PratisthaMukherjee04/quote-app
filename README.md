# ✨ EchoLines

A full-stack MERN application for collecting, managing, and revisiting meaningful quotes.

EchoLines provides a beautiful and modern space where users can save thoughts, wisdom, motivation, emotions, and memorable lines. Users can create an account, securely log in, and manage their own collection of quotes through an intuitive dashboard.

---

## 🚀 Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* Secure Password Hashing with bcrypt

### Quote Management

* Create Quotes
* View Quotes
* Edit Quotes
* Delete Quotes
* Search Quotes by Text or Author

### UI & Experience

* Modern Gradient Design
* Animated Glow Effects
* Colorful Quote Cards
* Hover Animations
* Toast Notifications
* Responsive Layout
* Mood Detection Labels

---

## 🛠️ Tech Stack

### Frontend

* React
* React Router DOM
* Axios
* React Toastify
* CSS3

### Backend

* Node.js
* Express.js
* JWT
* bcryptjs

### Database

* MongoDB
* Mongoose

---

## 📂 Project Structure

Quotes-App/

├── frontend/

│   ├── components/

│   ├── pages/

│   ├── services/

│   ├── styles/

│   └── utils/

│

├── backend/

│   ├── controllers/

│   ├── middleware/

│   ├── models/

│   ├── routes/

│   └── server.js

---

## ⚙️ How To Run The Backend

### 1. Navigate to Backend

```bash
cd backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create .env File

```env
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_secret_key
```

### 4. Start Backend

```bash
npm run dev
```

Backend runs on:

```plaintext
http://localhost:5000
```

---

## ⚙️ How To Run The Frontend

### 1. Navigate to Frontend

```bash
cd frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Frontend

```bash
npm start
```

Frontend runs on:

```plaintext
http://localhost:3000
```

---

## 📡 API Endpoints

### Authentication

#### Register User

```http
POST /api/auth/signup
```

#### Login User

```http
POST /api/auth/login
```

---

### Quotes

#### Get All Quotes

```http
GET /api/quotes
```

#### Create Quote

```http
POST /api/quotes
```

#### Update Quote

```http
PUT /api/quotes/:id
```

#### Delete Quote

```http
DELETE /api/quotes/:id
```

---

## 🔒 Environment Variables

Create a `.env` file inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_secret_key
```

---

## 🌌 About EchoLines

EchoLines was built as a full-stack MERN project to practice authentication, REST APIs, MongoDB integration, frontend-backend communication, and modern UI design while creating a calm and visually engaging experience for preserving meaningful quotes.
