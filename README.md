# PrePilot 🎯

**Your next interview starts here.**

PrePilot is a career preparation platform designed to help students and aspiring developers organize their learning, practise interview questions, and prepare for technical interviews.

## 🚀 Features

### 1. Authentication
- Login and Signup interface.
- User account management (planned).

### 2. Career Selection
- Select your preferred career path.
- Personalized preparation journey.

### 3. Dashboard
- Access learning and interview preparation modules.
- Track learning activities.

### 4. Courses
- Create and manage courses.
- Organize learning material by topics.
- Public and private course visibility.

### 5. Learning Resources
- Notes
- Learning links
- Interview questions
- Study files
- Assignments

### 6. Interview Preparation
- Practise technical interview questions.
- View sample answers.
- Prepare using mock interview prompts.

### 7. Progress Tracking
- Track completed learning activities.

## 🛠️ Tech Stack

**Frontend**
- React.js
- JavaScript
- CSS
- Vite

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB

**Tools**
- Git
- GitHub
- VS Code
- Postman

## 📁 Project Structure

```text
project-root/
├── Backend/
│   ├── config/         
│   ├── controller/     
│   ├── middleware/     
│   ├── models/         
│   ├── node_modules/   
│   ├── routes/         
│   ├── utils/          
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── node_modules/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   │   └── Auth.jsx
│   │   │   ├── Career/       
│   │   │   ├── Courses/
│   │   │   │   ├── CourseDetails/   
│   │   │   │   ├── CreateCourse/    
│   │   │   │   ├── Cources.jsx       
│   │   │   │   └── Courses.css
│   │   │   ├── Dashboard/
│   │   │   │   ├── Dashboard.css    
│   │   │   │   └── Dashboard.jsx     
│   │   │   ├── CustomCursor.jsx
│   │   │   └── Navbar.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── eslint.config.js
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── readme.md
└── .gitignore
```

## ⚙️ Installation and Setup

### Clone the repository

```bash
git clone https://github.com/Mayuriy25/Prepilot.git
cd Prepilot
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Backend Setup

Open another terminal:

```bash
cd Backend
npm install
npm run dev
```

Configure your environment variables in `Backend/.env` before starting the backend.

## 🔐 Environment Variables

Create a `.env` file inside the Backend directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Never commit your actual `.env` file.

## 🚧  📌 Project Status

**Status: In Development**

PrePilot is currently under development. Features are being implemented incrementally.

## 👩‍💻 Author

**Mayuri Mangesh Yende**

- GitHub: [Mayuriy25](https://github.com/Mayuriy25)

---

*Building better preparation habits, one step at a time.* 💜