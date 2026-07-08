import React from 'react'
import { motion } from "motion/react"
import {
    FaUserTie,
    FaBriefcase,
    FaFileUpload,
    FaMicrophoneAlt,
    FaChartLine,
} from "react-icons/fa";
import { useState } from 'react';
import axios from "axios"
import { ServerUrl } from '../App';
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from '../redux/userSlice';

function Step1SetUp({ onStart }) {
    const { userData } = useSelector((state) => state.user)
    const dispatch = useDispatch()
    const [role, setRole] = useState("");
    const [experience, setExperience] = useState("");
    const [mode, setMode] = useState("Technical");
    const [resumeFile, setResumeFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [projects, setProjects] = useState([]);
    const [skills, setSkills] = useState([]);
    const [resumeText, setResumeText] = useState("");
    const [resumeUrl, setResumeUrl] = useState("");
    const [resumePublicId, setResumePublicId] = useState("");
    const [analysisDone, setAnalysisDone] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);

    const handleUploadResume = async () => {
        if (!resumeFile || analyzing) return;
        setAnalyzing(true)
        const formdata = new FormData()
        formdata.append("resume", resumeFile)
        try {
            const result = await axios.post(ServerUrl + "/api/interview/resume", formdata, { withCredentials: true })
            setRole(result.data.role || "");
            setExperience(result.data.experience || "");
            setProjects(result.data.projects || []);
            setSkills(result.data.skills || []);
            setResumeText(result.data.resumeText || "");
            setResumeUrl(result.data.resumeUrl || "");
            setResumePublicId(result.data.resumePublicId || "");
            setAnalysisDone(true);
            setAnalyzing(false);
        } catch (error) {
            console.log(error)
            setAnalyzing(false);
        }
    }

    const handleStart = async () => {
        setLoading(true)
        try {
            const result = await axios.post(ServerUrl + "/api/interview/generate-questions",
                { role, experience, mode, resumeText, resumeUrl, resumePublicId, projects, skills },
                { withCredentials: true })
            if (userData) {
                dispatch(setUserData({ ...userData, credits: result.data.creditsLeft }))
            }
            setLoading(false)
            onStart(result.data)
        } catch (error) {
            console.log(error)
            setLoading(false)
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className='min-h-screen flex items-center justify-center px-4'
            style={{ backgroundColor: '#0A0F1E' }}>

            <div
                className='w-full max-w-6xl rounded-3xl shadow-2xl grid md:grid-cols-2 overflow-hidden'
                style={{ backgroundColor: '#0D1526', border: '1px solid #1A2A3A' }}>

                {/* Left Panel */}
                <motion.div
                    initial={{ x: -80, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.7 }}
                    className='relative p-12 flex flex-col justify-center'
                    style={{ backgroundColor: '#0B1A2C', borderRight: '1px solid #1A2A3A' }}>

                    <h2 className="text-4xl font-bold mb-6 text-white">
                        Start Your AI Interview
                    </h2>

                    <p className="mb-10" style={{ color: '#DCE3EC' }}>
                        Practice real interview scenarios powered by AI.
                        Improve communication, technical skills, and confidence.
                    </p>

                    <div className='space-y-5'>
                        {[
                            {
                                icon: <FaUserTie className="text-xl" style={{ color: '#4ADE80' }} />,
                                text: "Choose Role & Experience",
                            },
                            {
                                icon: <FaMicrophoneAlt className="text-xl" style={{ color: '#4ADE80' }} />,
                                text: "Smart Voice Interview",
                            },
                            {
                                icon: <FaChartLine className="text-xl" style={{ color: '#4ADE80' }} />,
                                text: "Performance Analytics",
                            },
                        ].map((item, index) => (
                            <motion.div key={index}
                                initial={{ y: 30, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3 + index * 0.15 }}
                                whileHover={{ scale: 1.03 }}
                                className='flex items-center space-x-4 p-4 rounded-xl cursor-pointer transition'
                                style={{ backgroundColor: '#0D1526', border: '1px solid #1A2A3A' }}>
                                {item.icon}
                                <span className='font-medium text-white'>{item.text}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Right Panel */}
                <motion.div
                    initial={{ x: 80, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.7 }}
                    className="p-12"
                    style={{ backgroundColor: '#0D1526' }}>

                    <h2 className='text-3xl font-bold mb-8 text-white'>
                        Interview Setup
                    </h2>

                    <div className='space-y-6'>

                        {/* Role Input */}
                        <div className='relative'>
                            <FaUserTie className='absolute top-4 left-4' style={{ color: '#4ADE80' }} />
                            <input
                                type='text'
                                placeholder='Enter role'
                                className='w-full pl-12 pr-4 py-3 rounded-xl outline-none transition'
                                style={{
                                    backgroundColor: '#111E35',
                                    border: '1px solid #1A2A3A',
                                    color: '#FFFFFF',
                                    caretColor: '#4ADE80'
                                }}
                                onFocus={e => e.target.style.borderColor = '#16A34A'}
                                onBlur={e => e.target.style.borderColor = '#1A2A3A'}
                                onChange={(e) => setRole(e.target.value)}
                                value={role} />
                        </div>

                        {/* Experience Input */}
                        <div className='relative'>
                            <FaBriefcase className='absolute top-4 left-4' style={{ color: '#4ADE80' }} />
                            <input
                                type='text'
                                placeholder='Experience (e.g. 2 years)'
                                className='w-full pl-12 pr-4 py-3 rounded-xl outline-none transition'
                                style={{
                                    backgroundColor: '#111E35',
                                    border: '1px solid #1A2A3A',
                                    color: '#FFFFFF',
                                    caretColor: '#4ADE80'
                                }}
                                onFocus={e => e.target.style.borderColor = '#16A34A'}
                                onBlur={e => e.target.style.borderColor = '#1A2A3A'}
                                onChange={(e) => setExperience(e.target.value)}
                                value={experience} />
                        </div>

                        {/* Mode Select */}
                        <select
                            value={mode}
                            onChange={(e) => setMode(e.target.value)}
                            className="w-full py-3 px-4 rounded-xl outline-none transition-all duration-300 shadow-md"
                            style={{
                                backgroundColor: '#16213A',
                                border: '1px solid #24344D',
                                color: '#CBD5E1',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                            }}
                            onFocus={(e) => {
                                e.target.style.borderColor = '#16A34A';
                                e.target.style.boxShadow = '0 0 0 4px rgba(22,163,74,0.15)';
                            }}
                            onBlur={(e) => {
                                e.target.style.borderColor = '#24344D';
                                e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                            }}
                        >
                            <option
                                value="Technical"
                                style={{
                                    backgroundColor: '#16213A',
                                    color: '#E2E8F0'
                                }}
                            >
                                💻 Technical Interview
                            </option>

                            <option
                                value="HR"
                                style={{
                                    backgroundColor: '#16213A',
                                    color: '#E2E8F0'
                                }}
                            >
                                👥 HR Interview
                            </option>
                        </select>

                        {/* Resume Upload */}
                        {!analysisDone && (
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                onClick={() => document.getElementById("resumeUpload").click()}
                                className='border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition'
                                style={{ borderColor: '#1A3A2A', backgroundColor: '#0B1A2C' }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.borderColor = '#16A34A'
                                    e.currentTarget.style.backgroundColor = '#0D2B1A'
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.borderColor = '#1A3A2A'
                                    e.currentTarget.style.backgroundColor = '#0B1A2C'
                                }}>

                                <FaFileUpload className='text-4xl mx-auto mb-3' style={{ color: '#4ADE80' }} />

                                <input
                                    type="file"
                                    accept="application/pdf"
                                    id="resumeUpload"
                                    className='hidden'
                                    onChange={(e) => setResumeFile(e.target.files[0])} />

                                <p className='font-medium' style={{ color: '#94A3B8' }}>
                                    {resumeFile ? resumeFile.name : "Click to upload resume (Optional)"}
                                </p>

                                {resumeFile && (
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleUploadResume()
                                        }}
                                        className='mt-4 px-5 py-2 rounded-lg text-white transition font-medium'
                                        style={{ backgroundColor: '#16A34A' }}>
                                        {analyzing ? "Analyzing..." : "Analyze Resume"}
                                    </motion.button>
                                )}
                            </motion.div>
                        )}

                        {/* Resume Analysis Result */}
                        {analysisDone && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className='rounded-xl p-5 space-y-4'
                                style={{ backgroundColor: '#0B1A2C', border: '1px solid #1A3A2A' }}>

                                <h3 className='text-lg font-semibold text-white'>
                                    Resume Analysis Result
                                </h3>

                                {projects.length > 0 && (
                                    <div>
                                        <p className='font-medium mb-1' style={{ color: '#94A3B8' }}>Projects:</p>
                                        <ul className='list-disc list-inside space-y-1' style={{ color: '#64748B' }}>
                                            {projects.map((p, i) => (
                                                <li key={i}>{p}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {skills.length > 0 && (
                                    <div>
                                        <p className='font-medium mb-1' style={{ color: '#94A3B8' }}>Skills:</p>
                                        <div className='flex flex-wrap gap-2'>
                                            {skills.map((s, i) => (
                                                <span
                                                    key={i}
                                                    className='px-3 py-1 rounded-full text-sm font-medium'
                                                    style={{ backgroundColor: '#0D2B1A', color: '#4ADE80' }}>
                                                    {s}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {/* Start Button */}
                        <motion.button
                            onClick={handleStart}
                            disabled={!role || !experience || loading}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.95 }}
                            className='w-full text-white py-3 rounded-full text-lg font-semibold transition duration-300 shadow-md'
                            style={{
                                backgroundColor: (!role || !experience || loading) ? '#1F2937' : '#16A34A',
                                color: (!role || !experience || loading) ? '#4B5563' : '#FFFFFF'
                            }}>
                            {loading ? "Starting..." : "Start Interview"}
                        </motion.button>

                    </div>
                </motion.div>
            </div>
        </motion.div>
    )
}

export default Step1SetUp