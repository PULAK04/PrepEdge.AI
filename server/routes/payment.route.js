import express from "express"
import isAuth from "../middlewares/isAuth.js"
import { createOrder, verifyPayment } from "../controllers/payment.controller.js"
import { redisRateLimiter } from "../middlewares/rateLimiter.js";

const paymentLimiter = redisRateLimiter({
  keyPrefix: "payment",
  windowSeconds: 60,
  maxRequests: 5,
});

const paymentRouter = express.Router()

paymentRouter.post("/order" , isAuth , paymentLimiter, createOrder )
paymentRouter.post("/verify" , isAuth , paymentLimiter, verifyPayment )


export default paymentRouter