import React from 'react'
import { BsRobot } from 'react-icons/bs'

function Footer() {
  return (
    <div className='flex justify-center px-4 pb-10 py-4 pt-10' style={{ backgroundColor: '#0A0F1E' }}>
      <div
        className='w-full max-w-6xl rounded-[24px] shadow-lg py-8 px-3 text-center'
        style={{
          backgroundColor: '#0D1526',
          border: '3px solid #1A2A3A'
        }}>
        <div className='flex justify-center items-center gap-3 mb-3'>
          <div className='p-2 rounded-lg' style={{ backgroundColor: '#16A34A' }}>
            <BsRobot size={16} className='text-white' />
          </div>
          <h2 className='font-semibold text-white'>PrepEdge.AI</h2>
        </div>
        <p className='text-sm max-w-xl mx-auto' style={{ color: '#DCE3EC' }}>
          AI-powered interview preparation platform designed to improve
          communication skills, technical depth and professional confidence.
        </p>
      </div>
    </div>
  )
}

export default Footer