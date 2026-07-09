# PrepEdge.AI - AI-Powered Mock Interview Platform

PrepEdge.AI is a full-stack AI-powered mock interview platform that helps users practice Technical and HR interviews through voice-based and text-based interactions. The platform analyzes resumes, generates role-specific interview questions, evaluates answers, provides personalized feedback, and stores interview reports for performance tracking.

---

## Live Links

- GitHub: [GitHub](https://github.com/PULAK04)
- Demo: [Live](https://prepedge-ai-1-client.onrender.com)

---

## Features

- AI-powered resume analysis using OpenRouter API
- Technical and HR interview modes
- Voice-based and text-based interview interaction
- AI-generated role-based interview questions
- AI-based answer evaluation and personalized feedback
- 3-metric performance scoring based on confidence, communication, and correctness
- Structured interview flow with timed questions
- PDF resume upload and text extraction
- Cloudinary-based resume storage
- Redis caching for repeated resume analysis and report/history APIs
- Redis rate limiting for AI-heavy routes
- Credit-based SaaS system
- Razorpay payment integration
- Firebase Google Authentication
- JWT cookie-based protected APIs
- MongoDB-based interview, user, payment, and report management

---

## Tech Stack

### Frontend

- React.js
- Redux Toolkit
- Tailwind CSS
- Framer Motion
- Axios
- React Icons
- Firebase Authentication
- Browser Speech Synthesis API
- Browser Speech Recognition API

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer
- PDF.js / pdfjs-dist
- Cloudinary
- Redis / ioredis
- Razorpay
- OpenRouter API

---

## Project Structure

```txt
PrepEdge.AI
├── client
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   │   ├── AuthModel.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Step1SetUp.jsx
│   │   │   ├── Step2Interview.jsx
│   │   │   ├── Step3Report.jsx
│   │   │   └── Timer.jsx
│   │   ├── pages
│   │   │   ├── Auth.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── InterviewHistory.jsx
│   │   │   ├── InterviewPage.jsx
│   │   │   ├── InterviewReport.jsx
│   │   │   └── Pricing.jsx
│   │   ├── redux
│   │   │   ├── store.js
│   │   │   └── userSlice.js
│   │   ├── firebase.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── .env
│
├── server
│   ├── config
│   │   ├── cloudinary.js
│   │   ├── connectDb.js
│   │   ├── env.js
│   │   └── redis.js
│   ├── controllers
│   │   ├── auth.controller.js
│   │   ├── interview.controller.js
│   │   ├── payment.controller.js
│   │   └── user.controller.js
│   ├── middlewares
│   │   ├── cache.js
│   │   ├── isAuth.js
│   │   ├── multer.js
│   │   └── rateLimiter.js
│   ├── models
│   │   ├── interview.model.js
│   │   ├── payment.model.js
│   │   └── user.model.js
│   ├── routes
│   │   ├── auth.route.js
│   │   ├── interview.route.js
│   │   ├── payment.route.js
│   │   └── user.route.js
│   ├── services
│   │   ├── openRouter.service.js
│   │   └── razorpay.service.js
│   ├── public
│   ├── .env
│   ├── .gitignore
│   ├── index.js
│   ├── package-lock.json
│   └── package.json
```

---

## Key Implementation Details

### Resume Analysis

The platform allows users to upload a PDF resume. The backend extracts resume text using PDF.js and sends the extracted content to OpenRouter AI for structured analysis. The AI extracts useful information such as role, experience, projects, and technical skills.

### AI Question Generation

Based on the user's selected role, experience, interview mode, resume content, projects, and skills, OpenRouter AI generates a structured interview flow. The generated questions follow a practical difficulty progression.

### Voice-Based Interview Experience

The interview interface supports both voice-based and text-based answers. Browser Speech Synthesis is used to make the AI interviewer speak questions and feedback, while Speech Recognition converts the user's spoken answer into text.

### AI Answer Evaluation

Each submitted answer is evaluated using AI across three performance metrics:

- Confidence
- Communication
- Correctness

The platform generates a final score and personalized feedback based on the candidate's response quality.

### Redis Caching

Redis is used to cache repeated resume analysis results, interview history, and interview reports. This reduces repeated AI processing and improves response time. Repeated resume analysis latency was reduced by approximately 60% using Redis caching.

### Redis Rate Limiting

Redis-based rate limiting is applied to AI-heavy routes such as resume analysis, question generation, and answer evaluation. This helps prevent excessive AI API usage and protects backend resources.

### Cloudinary Resume Storage

Uploaded resumes are stored securely on Cloudinary instead of the local server. This makes file handling more reliable for deployment and production environments.

### Credit-Based SaaS System

The platform uses a credit-based system where users spend credits to start interview sessions. Razorpay is integrated for purchasing credits, and MongoDB stores payment and credit-related data.

### Authentication and Authorization

Firebase Google Authentication is used for user login, while backend routes are protected using JWT-based authentication stored in cookies.

---

## Future Improvements

- Add BullMQ for background processing of AI-heavy tasks
- Add Razorpay webhooks for more reliable payment verification
- Add admin dashboard for users, payments, and interview analytics
- Add company-specific interview preparation mode
- Add interview replay and progress tracking
- Add email notifications for reports and payments
- Add support for multiple resume versions
- Improve browser compatibility for voice recognition

---

## Author

**Shayan**

- GitHub: [GitHub profile link](https://github.com/PULAK04)
- LinkedIn: [LinkedIn profile link](https://www.linkedin.com/in/shayan-adhikary-6a18a5288/)

---

## License

This project is for educational and portfolio purposes.
