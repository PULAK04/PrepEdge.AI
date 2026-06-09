import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from "axios"
import { ServerUrl } from '../App'
import { FaArrowLeft } from 'react-icons/fa'

function InterviewHistory() {
    const [interviews, setInterviews] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        const getMyInterviews = async () => {
            try {
                const result = await axios.get(ServerUrl + "/api/interview/get-interview", { withCredentials: true })
                setInterviews(result.data)
            } catch (error) {
                console.log(error)
            }
        }
        getMyInterviews()
    }, [])

    return (
        <div className='min-h-screen py-10' style={{ backgroundColor: '#0A0F1E' }}>
            <div className='w-[90vw] lg:w-[70vw] max-w-[90%] mx-auto'>

                {/* Header */}
                <div className='mb-10 w-full flex items-start gap-4 flex-wrap'>
                    <button
                        onClick={() => navigate("/")}
                        className='mt-1 p-3 rounded-full transition shadow-md'
                        style={{ backgroundColor: '#0D1526', border: '1px solid #1A2A3A' }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = '#16A34A'}
                        onMouseLeave={e => e.currentTarget.style.borderColor = '#1A2A3A'}>
                        <FaArrowLeft style={{ color: '#94A3B8' }} />
                    </button>

                    <div>
                        <h1 className='text-3xl font-bold text-white'>
                            Interview History
                        </h1>
                        <p className='mt-2' style={{ color: '#DCE3EC' }}>
                            Track your past interviews and performance reports
                        </p>
                    </div>
                </div>

                {/* Empty State */}
                {interviews.length === 0 ? (
                    <div
                        className='p-10 rounded-2xl text-center'
                        style={{ backgroundColor: '#0D1526', border: '1px solid #1A2A3A' }}>
                        <p style={{ color: '#DCE3EC' }}>
                            No interviews found. Start your first interview.
                        </p>
                    </div>
                ) : (
                    <div className='grid gap-6'>
                        {interviews.map((item, index) => (
                            <div
                                key={index}
                                onClick={() => navigate(`/report/${item._id}`)}
                                className='p-6 rounded-2xl transition-all duration-300 cursor-pointer'
                                style={{
                                    backgroundColor: '#0D1526',
                                    border: '1px solid #1A2A3A',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.borderColor = '#16A34A'
                                    e.currentTarget.style.boxShadow = '0 8px 32px rgba(22,163,74,0.15)'
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.borderColor = '#1A2A3A'
                                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)'
                                }}>

                                <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>

                                    {/* Left Info */}
                                    <div>
                                        <h3 className="text-lg font-semibold text-white">
                                            {item.role}
                                        </h3>
                                        <p className="text-sm mt-1" style={{ color: '#DCE3EC' }}>
                                            {item.experience} • {item.mode}
                                        </p>
                                        <p className="text-xs mt-2" style={{ color: '#DCE3EC' }}>
                                            {new Date(item.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>

                                    {/* Right: Score + Badge */}
                                    <div className='flex items-center gap-6'>

                                        {/* Score */}
                                        <div className="text-right">
                                            <p className="text-xl font-bold" style={{ color: '#4ADE80' }}>
                                                {item.finalScore || 0}/10
                                            </p>
                                            <p className="text-xs" style={{ color: '#64748B' }}>
                                                Overall Score
                                            </p>
                                        </div>

                                        {/* Status Badge */}
                                        <span
                                            className='px-4 py-1 rounded-full text-xs font-medium'
                                            style={
                                                item.status === "completed"
                                                    ? { backgroundColor: '#0D2B1A', color: '#4ADE80' }
                                                    : { backgroundColor: '#2D2000', color: '#FBBF24' }
                                            }>
                                            {item.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default InterviewHistory