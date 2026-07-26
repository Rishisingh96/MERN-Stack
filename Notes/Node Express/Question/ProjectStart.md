
Agar **Express.js backend** ka clean setup chahiye (Machine Test ke liye), to ye commands yaad rakh lo.

### 1. Project Create

```bash
mkdir backend
cd backend
npm init -y
```

### 2. Install Dependencies

```bash
npm install express mongoose cors dotenv
```

### 3. Install Development Dependencies

```bash
npm install -D nodemon
```

### 4. Folder Structure

```text
backend/
│── node_modules/
│── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── app.js
│── .env
│── .gitignore
│── package.json
│── server.js
```

### 5. package.json Scripts

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

### 6. server.js

```javascript
require("dotenv").config();

const app = require("./src/app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### 7. src/app.js

```javascript
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});

module.exports = app;
```

### 8. .env

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_db
```

### 9. .gitignore

```gitignore
node_modules
.env
```

### 10. Run Project

```bash
npm run dev
```

---

## Agar ES Modules (`import/export`) use karna hai

### package.json

```json
{
  "type": "module"
}
```

### Install

```bash
npm install express mongoose cors dotenv
npm install -D nodemon
```

### server.js

```javascript
import dotenv from "dotenv";
import app from "./src/app.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### app.js

```javascript
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});

export default app;
```

---

### 🚀 Machine Test Tip

Aaj kal **ES Modules (`import/export`)** zyada use hote hain, isliye Machine Test ke liye ye stack yaad rakho:

```bash
mkdir backend
cd backend
npm init -y

npm install express mongoose cors dotenv
npm install -D nodemon

mkdir src
cd src
mkdir config controllers middleware models routes utils
cd ..

touch server.js .env .gitignore
touch src/app.js
```

Ye setup 2–3 minute me ho jata hai aur MERN machine tests me kaafi common hota hai.



Bhai ye dono packages **har Express backend me almost mandatory** hote hain. Simple language me samajh:

---

# 1. `cors`

**Full Form:** Cross-Origin Resource Sharing

### Problem kya hoti hai?

Maan lo:

* Frontend (React): `http://localhost:5173`
* Backend (Express): `http://localhost:5000`

React backend ko request bhejega.

```js
fetch("http://localhost:5000/api/users")
```

Browser bolega:

> ❌ Blocked by CORS Policy

Kyun?

Kyuki **5173 aur 5000 different origins** hain.

Browser security ke liye request block kar deta hai.

---

### Solution

```javascript
import cors from "cors";

app.use(cors());
```

Ab browser ko permission mil gayi.

React backend se data le sakta hai.

---

### Without CORS

```
React
   |
   | ❌ Request Block
   ↓
Express
```

---

### With CORS

```
React
   |
   | ✅ Request
   ↓
Express
```

---

### Production me

Har kisi ko permission nahi dete.

```javascript
app.use(
  cors({
    origin: "https://mywebsite.com",
  })
);
```

Sirf meri website hi API use kar sakti hai.

---

# 2. `dotenv`

Ye package **Environment Variables** read karta hai.

Simple language me:

Jo secret information hoti hai usko code ke andar nahi likhte.

Jaise:

* Database URL
* JWT Secret
* API Keys
* Cloudinary Keys
* Razorpay Secret
* Stripe Secret

Ye sab `.env` file me rakhte hain.

---

### Example

`.env`

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/mydb
JWT_SECRET=mysecret123
```

---

Code me

```javascript
import dotenv from "dotenv";

dotenv.config();

console.log(process.env.PORT);
console.log(process.env.JWT_SECRET);
```

Output

```
5000
mysecret123
```

---

### Agar dotenv use nahi karoge

Fir tumhe aise likhna padega

```javascript
const PORT = 5000;

const MONGO_URI =
  "mongodb://localhost:27017/mydb";

const JWT_SECRET =
  "mysecret123";
```

Ye galat practice hai.

---

### GitHub Problem

Agar secrets code me likh diye

```javascript
const JWT_SECRET = "123456";
```

Aur GitHub pe push kar diya

To sab log dekh sakte hain.

Isi liye `.env` use karte hain.

Aur `.gitignore` me likhte hain

```
.env
```

Taaki GitHub pe upload hi na ho.

---

# Dono ka role ek saath

```
Frontend (React)
        │
        │ Request
        ▼
Express Server
   │
   ├── cors()
   │      ↓
   │  Browser ko permission deta hai
   │
   └── dotenv.config()
          ↓
    .env file ke secrets load karta hai

           │
           ▼
      MongoDB / JWT / APIs
```

## Interview me agar puchhe:

**Q. What is CORS?**

> CORS (Cross-Origin Resource Sharing) is a browser security mechanism. The `cors` package allows our frontend running on a different origin (domain, port, or protocol) to access the Express backend.

**Q. What is dotenv?**

> `dotenv` loads environment variables from a `.env` file into `process.env`, allowing us to keep sensitive information like database URLs, API keys, and secrets out of the source code.
