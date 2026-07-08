import express from "express";
import isAuth from "../middlewares/isAuth.js";
import { upload } from "../middlewares/multer.js";
import {
  analyzeResume,
  finishInterview,
  generateQuestion,
  getInterviewReport,
  getMyInterviews,
  submitAnswer
} from "../controllers/interview.controller.js";
import { redisRateLimiter } from "../middlewares/rateLimiter.js";
import { cacheResponse } from "../middlewares/cache.js";

const interviewRouter = express.Router();

const resumeAnalyzeLimiter = redisRateLimiter({
  keyPrefix: "resume-analyze",
  windowSeconds: 60 * 60,
  maxRequests: 10,
});

const questionGenerateLimiter = redisRateLimiter({
  keyPrefix: "generate-question",
  windowSeconds: 60 * 60,
  maxRequests: 5,
});

const answerSubmitLimiter = redisRateLimiter({
  keyPrefix: "submit-answer",
  windowSeconds: 60,
  maxRequests: 10,
});

interviewRouter.post(
  "/resume",
  isAuth,
  resumeAnalyzeLimiter,
  upload.single("resume"),
  analyzeResume
);

interviewRouter.post(
  "/generate-questions",
  isAuth,
  questionGenerateLimiter,
  generateQuestion
);

interviewRouter.post(
  "/submit-answer",
  isAuth,
  answerSubmitLimiter,
  submitAnswer
);

interviewRouter.post("/finish", isAuth, finishInterview);

interviewRouter.get(
  "/get-interview",
  isAuth,
  cacheResponse((req) => `interviews:${req.userId}`, 60),
  getMyInterviews
);

interviewRouter.get(
  "/report/:id",
  isAuth,
  cacheResponse((req) => `report:${req.userId}:${req.params.id}`, 300),
  getInterviewReport
);

export default interviewRouter;