import React from 'react'
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { motion } from "motion/react"
import { buildStyles, CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

function Step3Report({ report }) {
  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0A0F1E' }}>
        <p className="text-lg" style={{ color: '#DCE3EC' }}>Loading Report...</p>
      </div>
    );
  }

  const navigate = useNavigate()
  const {
    finalScore = 0,
    confidence = 0,
    communication = 0,
    correctness = 0,
    questionWiseScore = [],
  } = report;

  const questionScoreData = questionWiseScore.map((score, index) => ({
    name: `Q${index + 1}`,
    score: score.score || 0
  }))

  const skills = [
    { label: "Confidence", value: confidence },
    { label: "Communication", value: communication },
    { label: "Correctness", value: correctness },
  ];

  let performanceText = "";
  let shortTagline = "";

  if (finalScore >= 8) {
    performanceText = "Ready for job opportunities.";
    shortTagline = "Excellent clarity and structured responses.";
  } else if (finalScore >= 5) {
    performanceText = "Needs minor improvement before interviews.";
    shortTagline = "Good foundation, refine articulation.";
  } else {
    performanceText = "Significant improvement required.";
    shortTagline = "Work on clarity and confidence.";
  }

  const score = finalScore;
  const percentage = (score / 10) * 100;

  const downloadPDF = () => {
    const doc = new jsPDF("p", "mm", "a4");
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const contentWidth = pageWidth - margin * 2;
    let currentY = 25;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(34, 197, 94);
    doc.text("AI Interview Performance Report", pageWidth / 2, currentY, { align: "center" });
    currentY += 5;
    doc.setDrawColor(34, 197, 94);
    doc.line(margin, currentY + 2, pageWidth - margin, currentY + 2);
    currentY += 15;

    doc.setFillColor(240, 253, 244);
    doc.roundedRect(margin, currentY, contentWidth, 20, 4, 4, "F");
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text(`Final Score: ${finalScore}/10`, pageWidth / 2, currentY + 12, { align: "center" });
    currentY += 30;

    doc.setFillColor(249, 250, 251);
    doc.roundedRect(margin, currentY, contentWidth, 30, 4, 4, "F");
    doc.setFontSize(12);
    doc.text(`Confidence: ${confidence}`, margin + 10, currentY + 10);
    doc.text(`Communication: ${communication}`, margin + 10, currentY + 18);
    doc.text(`Correctness: ${correctness}`, margin + 10, currentY + 26);
    currentY += 45;

    let advice = finalScore >= 8
      ? "Excellent performance. Maintain confidence and structure. Continue refining clarity and supporting answers with strong real-world examples."
      : finalScore >= 5
        ? "Good foundation shown. Improve clarity and structure. Practice delivering concise, confident answers with stronger supporting examples."
        : "Significant improvement required. Focus on structured thinking, clarity, and confident delivery. Practice answering aloud regularly.";

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(220);
    doc.roundedRect(margin, currentY, contentWidth, 35, 4, 4);
    doc.setFont("helvetica", "bold");
    doc.text("Professional Advice", margin + 10, currentY + 10);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    const splitAdvice = doc.splitTextToSize(advice, contentWidth - 20);
    doc.text(splitAdvice, margin + 10, currentY + 20);
    currentY += 50;

    autoTable(doc, {
      startY: currentY,
      margin: { left: margin, right: margin },
      head: [["#", "Question", "Score", "Feedback"]],
      body: questionWiseScore.map((q, i) => [`${i + 1}`, q.question, `${q.score}/10`, q.feedback]),
      styles: { fontSize: 9, cellPadding: 5, valign: "top" },
      headStyles: { fillColor: [34, 197, 94], textColor: 255, halign: "center" },
      columnStyles: {
        0: { cellWidth: 10, halign: "center" },
        1: { cellWidth: 55 },
        2: { cellWidth: 20, halign: "center" },
        3: { cellWidth: "auto" },
      },
      alternateRowStyles: { fillColor: [249, 250, 251] },
    });

    doc.save("AI_Interview_Report.pdf");
  };

  return (
    <div
      className='min-h-screen px-4 sm:px-6 lg:px-10 py-8'
      style={{ backgroundColor: '#0A0F1E' }}>

      {/* Header */}
      <div className='mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
        <div className='md:mb-10 w-full flex items-start gap-4 flex-wrap'>
          <button
            onClick={() => navigate("/history")}
            className='mt-1 p-3 rounded-full transition shadow-lg'
            style={{ backgroundColor: '#0D1526', border: '1px solid #1A2A3A' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = '#16A34A'}
            onMouseLeave={e => e.currentTarget.style.borderColor = '#1A2A3A'}>
            <FaArrowLeft style={{ color: '#94A3B8' }} />
          </button>

          <div>
            <h1 className='text-3xl font-bold text-white'>
              Interview Analytics Dashboard
            </h1>
            <p className='mt-2' style={{ color: '#DCE3EC' }}>
              AI-powered performance insights
            </p>
          </div>
        </div>

        <button
          onClick={downloadPDF}
          className='text-white px-6 py-3 rounded-xl shadow-md transition-all duration-300 font-semibold text-sm sm:text-base text-nowrap'
          style={{ backgroundColor: '#16A34A' }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = '#15803D'}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = '#16A34A'}>
          Download PDF
        </button>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8'>

        {/* Left Column */}
        <div className='space-y-6'>

          {/* Overall Score */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl sm:rounded-3xl shadow-lg p-6 sm:p-8 text-center"
            style={{ backgroundColor: '#0D1526', border: '1px solid #1A2A3A' }}>

            <h3 className="mb-4 sm:mb-6 text-sm sm:text-base" style={{ color: '#DCE3EC' }}>
              Overall Performance
            </h3>

            <div className='relative w-20 h-20 sm:w-25 sm:h-25 mx-auto'>
              <CircularProgressbar
                value={percentage}
                text={`${score}/10`}
                styles={buildStyles({
                  textSize: "18px",
                  pathColor: "#4ADE80",
                  textColor: "#4ADE80",
                  trailColor: "#1A2A3A",
                })}
              />
            </div>

            <p className="mt-3 text-xs sm:text-sm" style={{ color: '#DCE3EC' }}>
              Out of 10
            </p>

            <div className="mt-4">
              <p className="font-semibold text-white text-sm sm:text-base">
                {performanceText}
              </p>
              <p className="text-xs sm:text-sm mt-1" style={{ color: '#DCE3EC' }}>
                {shortTagline}
              </p>
            </div>
          </motion.div>

          {/* Skill Evaluation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className='rounded-2xl sm:rounded-3xl shadow-lg p-6 sm:p-8'
            style={{ backgroundColor: '#0D1526', border: '1px solid #1A2A3A' }}>

            <h3 className="text-base sm:text-lg font-semibold text-white mb-6">
              Skill Evaluation
            </h3>

            <div className='space-y-5'>
              {skills.map((s, i) => (
                <div key={i}>
                  <div className='flex justify-between mb-2 text-sm sm:text-base'>
                    <span style={{ color: '#DCE3EC' }}>{s.label}</span>
                    <span className='font-semibold' style={{ color: '#4ADE80' }}>{s.value}</span>
                  </div>
                  <div className='h-2 sm:h-3 rounded-full' style={{ backgroundColor: '#1A2A3A' }}>
                    <div
                      className='h-full rounded-full transition-all duration-700'
                      style={{ width: `${s.value * 10}%`, backgroundColor: '#16A34A' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className='lg:col-span-2 space-y-6'>

          {/* Performance Trend Chart */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className='rounded-2xl sm:rounded-3xl shadow-lg p-5 sm:p-8'
            style={{ backgroundColor: '#0D1526', border: '1px solid #1A2A3A' }}>

            <h3 className="text-base sm:text-lg font-semibold text-white mb-4 sm:mb-6">
              Performance Trend
            </h3>

            <div className='h-64 sm:h-72'>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={questionScoreData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1A2A3A" />
                  <XAxis dataKey="name" stroke="#DCE3EC" />
                  <YAxis domain={[0, 10]} stroke="#DCE3EC" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0D1526',
                      border: '1px solid #1A2A3A',
                      borderRadius: '8px',
                      color: '#F1F5F9'
                    }}
                    labelStyle={{ color: '#4ADE80' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#4ADE80"
                    fill="#0D2B1A"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Question Breakdown */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className='rounded-2xl sm:rounded-3xl shadow-lg p-5 sm:p-8'
            style={{ backgroundColor: '#0D1526', border: '1px solid #1A2A3A' }}>

            <h3 className="text-base sm:text-lg font-semibold text-white mb-6">
              Question Breakdown
            </h3>

            <div className='space-y-6'>
              {questionWiseScore.map((q, i) => (
                <div
                  key={i}
                  className='p-4 sm:p-6 rounded-xl sm:rounded-2xl'
                  style={{ backgroundColor: '#0B1A2C', border: '1px solid #1A2A3A' }}>

                  <div className='flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-4'>
                    <div>
                      <p className="text-xs" style={{ color: '#DCE3EC' }}>
                        Question {i + 1}
                      </p>
                      <p className="font-semibold text-sm sm:text-base leading-relaxed text-white">
                        {q.question || "Question not available"}
                      </p>
                    </div>

                    <div
                      className='px-3 py-1 rounded-full font-bold text-xs sm:text-sm w-fit'
                      style={{
                        backgroundColor: '#0D2B1A',
                        color: '#4ADE80',
                        border: '1px solid #1A3A2A'
                      }}>
                      {q.score ?? 0}/10
                    </div>
                  </div>

                  <div
                    className='p-4 rounded-lg'
                    style={{ backgroundColor: '#0A0F1E', border: '1px solid #1A3A2A' }}>
                    <p className='text-xs font-semibold mb-1' style={{ color: '#4ADE80' }}>
                      AI Feedback
                    </p>
                    <p className='text-sm leading-relaxed' style={{ color: '#DCE3EC' }}>
                      {q.feedback && q.feedback.trim() !== ""
                        ? q.feedback
                        : "No feedback available for this question."}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Step3Report