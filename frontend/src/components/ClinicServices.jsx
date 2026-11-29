import React from 'react'
import { FiUser, FiClipboard, FiCalendar } from 'react-icons/fi'

const ClinicServices = () => {
    const services = [
        {
            icon: FiUser,
            title: 'Specialist Consultations',
            description: 'Book a consultation with the doctor who fits your case, at the branch that suits you.',
        },
        {
            icon: FiClipboard,
            title: 'Visit Records & Prescriptions',
            description: 'Every visit is recorded by the doctor, and prescriptions stay in your account for later reference.',
        },
        {
            icon: FiCalendar,
            title: 'Follow-Up Care',
            description: 'Your doctor can schedule a follow-up so nothing is left open after the visit.',
        },
    ]

    return (
        <div className='my-16 text-[#262626] md:mx-10 space-y-6'>
            <div className='text-center space-y-2'>
                <h2 className='text-3xl font-medium'>What We Offer</h2>
                <p className='sm:w-1/2 mx-auto text-center text-sm text-gray-600'>
                    Care that fits your schedule, across all of our branches.
                </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 pt-4'>
                {services.map((service, index) => {
                    const IconComponent = service.icon
                    return (
                        <div
                            key={index}
                            className='bg-white border border-[#C9D8FF] rounded-xl p-6 shadow-sm hover:shadow-md transition-all space-y-3 flex flex-col items-start'
                        >
                            <div className='w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-primary'>
                                <IconComponent className='w-6 h-6' />
                            </div>
                            <h3 className='text-lg font-bold text-gray-800'>{service.title}</h3>
                            <p className='text-xs text-gray-600 leading-relaxed'>{service.description}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default ClinicServices
