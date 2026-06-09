import React, { useState } from 'react'
import { FaArrowLeft, FaCheckCircle } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { motion } from "motion/react";
import axios from 'axios';
import { ServerUrl } from '../App';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';

function Pricing() {
  const navigate = useNavigate()
  const [selectedPlan, setSelectedPlan] = useState("free");
  const [loadingPlan, setLoadingPlan] = useState(null);
  const dispatch = useDispatch()

  const plans = [
    {
      id: "free",
      name: "Free",
      price: "₹0",
      credits: 100,
      description: "Perfect for beginners starting interview preparation.",
      features: [
        "100 AI Interview Credits",
        "Basic Performance Report",
        "Voice Interview Access",
        "Limited History Tracking",
      ],
      default: true,
    },
    {
      id: "basic",
      name: "Starter Pack",
      price: "₹100",
      credits: 150,
      description: "Great for focused practice and skill improvement.",
      features: [
        "150 AI Interview Credits",
        "Detailed Feedback",
        "Performance Analytics",
        "Full Interview History",
      ],
    },
    {
      id: "pro",
      name: "Pro Pack",
      price: "₹500",
      credits: 650,
      description: "Best value for serious job preparation.",
      features: [
        "650 AI Interview Credits",
        "Advanced AI Feedback",
        "Skill Trend Analysis",
        "Priority AI Processing",
      ],
      badge: "Best Value",
    },
  ];

  const handlePayment = async (plan) => {
    try {
      setLoadingPlan(plan.id)
      const amount =
        plan.id === "basic" ? 100 :
        plan.id === "pro" ? 500 : 0;

      const result = await axios.post(ServerUrl + "/api/payment/order", {
        planId: plan.id,
        amount: amount,
        credits: plan.credits,
      }, { withCredentials: true })

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: result.data.amount,
        currency: "INR",
        name: "PrepEdge.AI",
        description: `${plan.name} - ${plan.credits} Credits`,
        order_id: result.data.id,
        handler: async function (response) {
          const verifypay = await axios.post(ServerUrl + "/api/payment/verify", response, { withCredentials: true })
          dispatch(setUserData(verifypay.data.user))
          alert("Payment Successful 🎉 Credits Added!");
          navigate("/")
        },
        theme: { color: "#16A34A" },
      }

      const rzp = new window.Razorpay(options)
      rzp.open()
      setLoadingPlan(null);
    } catch (error) {
      console.log(error)
      setLoadingPlan(null);
    }
  }

  return (
    <div className='min-h-screen py-16 px-6' style={{ backgroundColor: '#0A0F1E' }}>

      {/* Header */}
      <div className='max-w-6xl mx-auto mb-14 flex items-start gap-4'>
        <button
          onClick={() => navigate("/")}
          className='mt-2 p-3 rounded-full transition shadow-md'
          style={{ backgroundColor: '#0D1526', border: '1px solid #1A2A3A' }}
          onMouseEnter={e => e.currentTarget.style.borderColor = '#16A34A'}
          onMouseLeave={e => e.currentTarget.style.borderColor = '#1A2A3A'}>
          <FaArrowLeft style={{ color: '#94A3B8' }} />
        </button>

        <div className="text-center w-full">
          <h1 className="text-4xl font-bold text-white">
            Choose Your Plan
          </h1>
          <p className="mt-3 text-lg" style={{ color: '#DCE3EC' }}>
            Flexible pricing to match your interview preparation goals.
          </p>
        </div>
      </div>

      {/* Plans Grid */}
      <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
        {plans.map((plan) => {
          const isSelected = selectedPlan === plan.id

          return (
            <motion.div
              key={plan.id}
              whileHover={!plan.default ? { scale: 1.03 } : {}}
              onClick={() => !plan.default && setSelectedPlan(plan.id)}
              className='relative rounded-3xl p-8 transition-all duration-300'
              style={{
                backgroundColor: '#0D1526',
                border: isSelected ? '2px solid #16A34A' : '1px solid #1A2A3A',
                boxShadow: isSelected
                  ? '0 8px 40px rgba(22,163,74,0.2)'
                  : '0 4px 20px rgba(0,0,0,0.3)',
                cursor: plan.default ? 'default' : 'pointer'
              }}>

              {/* Best Value Badge */}
              {plan.badge && (
                <div
                  className="absolute top-6 right-6 text-white text-xs px-4 py-1 rounded-full shadow font-medium"
                  style={{ backgroundColor: '#16A34A' }}>
                  {plan.badge}
                </div>
              )}

              {/* Default Tag */}
              {plan.default && (
                <div
                  className="absolute top-6 right-6 text-xs px-3 py-1 rounded-full font-medium"
                  style={{ backgroundColor: '#111E35', color: '#DCE3EC', border: '1px solid #1A2A3A' }}>
                  Default
                </div>
              )}

              {/* Plan Name */}
              <h3 className="text-xl font-semibold text-white">
                {plan.name}
              </h3>

              {/* Price */}
              <div className="mt-4">
                <span className="text-3xl font-bold" style={{ color: '#4ADE80' }}>
                  {plan.price}
                </span>
                <p className="mt-1" style={{ color: '#DCE3EC' }}>
                  {plan.credits} Credits
                </p>
              </div>

              {/* Description */}
              <p className="mt-4 text-sm leading-relaxed" style={{ color: '#DCE3EC' }}>
                {plan.description}
              </p>

              {/* Features */}
              <div className="mt-6 space-y-3 text-left">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <FaCheckCircle className="text-sm flex-shrink-0" style={{ color: '#4ADE80' }} />
                    <span className="text-sm" style={{ color: '#DCE3EC' }}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              {!plan.default && (
                <button
                  disabled={loadingPlan === plan.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isSelected) {
                      setSelectedPlan(plan.id)
                    } else {
                      handlePayment(plan)
                    }
                  }}
                  className='w-full mt-8 py-3 rounded-xl font-semibold transition'
                  style={
                    isSelected
                      ? {
                          backgroundColor: '#16A34A',
                          color: '#FFFFFF',
                        }
                      : {
                          backgroundColor: '#111E35',
                          color: '#DCE3EC',
                          border: '1px solid #1A2A3A'
                        }
                  }
                  onMouseEnter={e => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = '#16A34A'
                      e.currentTarget.style.color = '#4ADE80'
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = '#1A2A3A'
                      e.currentTarget.style.color = '#94A3B8'
                    }
                  }}>
                  {loadingPlan === plan.id
                    ? "Processing..."
                    : isSelected
                      ? "Proceed to Pay"
                      : "Select Plan"}
                </button>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default Pricing