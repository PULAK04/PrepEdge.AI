import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from "motion/react"
import { BsRobot, BsCoin } from "react-icons/bs";
import { HiOutlineLogout } from "react-icons/hi";
import { FaUserAstronaut } from "react-icons/fa";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ServerUrl } from '../App';
import { setUserData } from '../redux/userSlice';
import AuthModel from './AuthModel';

function Navbar() {
    const { userData } = useSelector((state) => state.user)
    const [showCreditPopup, setShowCreditPopup] = useState(false)
    const [showUserPopup, setShowUserPopup] = useState(false)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [showAuth, setShowAuth] = useState(false);

    const handleLogout = async () => {
        try {
            await axios.get(ServerUrl + "/api/auth/logout", { withCredentials: true })
            dispatch(setUserData(null))
            setShowCreditPopup(false)
            setShowUserPopup(false)
            navigate("/")
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className='flex justify-center px-4 pt-6' style={{ backgroundColor: '#0A0F1E' }}>
            <motion.div
                initial={{ opacity: 0, y: -40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className='w-full max-w-6xl rounded-[24px] shadow-sm px-8 py-4 flex justify-between items-center relative'
                style={{
                    backgroundColor: '#0D1526',
                    border: '3px solid #1A2A3A'
                }}>

                {/* Logo */}
                <div
                    className='flex items-center gap-3 cursor-pointer'
                    onClick={() => navigate('/')}>
                    <div className='p-2 rounded-lg' style={{ backgroundColor: '#16A34A' }}>
                        <BsRobot size={18} className='text-white' />
                    </div>
                    <h1 className='font-semibold hidden md:block text-lg text-white'>PrepEdge.AI</h1>
                </div>

                {/* Right Side */}
                <div className='flex items-center gap-6 relative'>

                    {/* Credits Button */}
                    <div className='relative'>
                        <button
                            onClick={() => {
                                if (!userData) { setShowAuth(true); return; }
                                setShowCreditPopup(!showCreditPopup);
                                setShowUserPopup(false)
                            }}
                            className='flex items-center gap-2 px-4 py-2 rounded-full text-md transition'
                            style={{
                                backgroundColor: '#111E35',
                                color: '#4ADE80',
                                border: '2px solid #1A3A2A'
                            }}>
                            <BsCoin size={20} />
                            {userData?.credits || 0}
                        </button>

                        {showCreditPopup && (
                            <div
                                className='absolute right-[-50px] mt-3 w-64 shadow-2xl rounded-xl p-5 z-50'
                                style={{
                                    backgroundColor: '#0D1526',
                                    border: '1px solid #1A2A3A'
                                }}>
                                <p className='text-sm mb-4' style={{ color: '#94A3B8' }}>
                                    Need more credits to continue interviews?
                                </p>
                                <button
                                    onClick={() => navigate("/pricing")}
                                    className='w-full py-2 rounded-lg text-sm font-medium text-white transition-colors duration-200'
                                    style={{ backgroundColor: '#16A34A' }}
                                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#22C55E'}
                                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#16A34A'}
                                >
                                    Buy more credits
                                </button>
                            </div>
                        )}
                    </div>

                    {/* User Avatar */}
                    <div className='relative'>
                        <button
                            onClick={() => {
                                if (!userData) { setShowAuth(true); return; }
                                setShowUserPopup(!showUserPopup);
                                setShowCreditPopup(false)
                            }}
                            className='w-9 h-9 rounded-full flex items-center justify-center font-semibold text-white'
                            style={{ backgroundColor: '#16A34A' }}>
                            {userData ? userData?.name.slice(0, 1).toUpperCase() : <FaUserAstronaut size={16} />}
                        </button>

                        {showUserPopup && (
                            <div
                                className='absolute right-0 mt-3 w-48 shadow-2xl rounded-xl p-4 z-50'
                                style={{
                                    backgroundColor: '#0D1526',
                                    border: '1px solid #1A2A3A'
                                }}>
                                <p className='text-md font-medium mb-1' style={{ color: '#4ADE80' }}>
                                    {userData?.name}
                                </p>
                                <button
                                    onClick={() => navigate("/history")}
                                    className='w-full text-left text-sm py-2 transition'
                                    style={{ color: '#94A3B8' }}
                                    onMouseEnter={e => e.target.style.color = '#FFFFFF'}
                                    onMouseLeave={e => e.target.style.color = '#94A3B8'}>
                                    Interview History
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className='w-full text-left text-sm py-2 flex items-center gap-2'
                                    style={{ color: '#F87171' }}
                                    style={{ color: '#F87171' }}
                                    onMouseEnter={(e) => e.target.style.color = '#FCA5A5'}
                                    onMouseLeave={(e) => e.target.style.color = '#F87171'}>
                                    <HiOutlineLogout size={16} />
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>

                </div>
            </motion.div>

            {showAuth && <AuthModel onClose={() => setShowAuth(false)} />}
        </div>
    )
}

export default Navbar