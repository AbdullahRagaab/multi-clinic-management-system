import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
    return (
        <div>
            <div className='text-center text-2xl pt-10 text-gray-500'>
                <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
            </div>
            <div className='my-10 flex flex-col md:flex-row gap-12'>
                <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
                <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
                    <p>Clinova is the clinic management system behind our branches. Patients request an appointment with the
                        doctor they need, branch staff confirm the visit, and the doctor records the examination and the
                        prescription in the same place.
                    </p>
                    <p>It runs on one simple idea: the patient books, the branch confirms, the doctor records. Everyone works
                        from the same up-to-date information, so nothing has to be repeated at the reception desk.
                    </p>
                    <b className='text-gray-800'>Our Vision</b>
                    <p>Our vision is that getting care should not depend on paperwork. Any patient should be able to reach any
                        of our doctors, at any branch, and keep their own visit history with them.
                    </p>
                </div>
            </div>
            <div className='text-xl my-4'>
                <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
            </div>
            <div className='flex flex-col md:flex-row mb-20'>
                <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
                    <b>EFFICIENCY:</b>
                    <p>Request an appointment in a few steps and let the branch confirm it.</p>
                </div>
                <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
                    <b>MULTIPLE BRANCHES:</b>
                    <p>Choose the branch and the doctor that are easiest for you to reach.</p>
                </div>
                <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
                    <b>ONE RECORD:</b>
                    <p>Visits, prescriptions and follow-ups stay together in your account.</p>
                </div>
            </div>
        </div>
    )
}

export default About
