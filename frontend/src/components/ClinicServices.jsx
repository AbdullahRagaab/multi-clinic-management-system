import React from 'react'
import { FiEye, FiClipboard } from 'react-icons/fi'
import { TbEyeglass } from 'react-icons/tb'

const ClinicServices = () => {
    const services = [
        {
            icon: FiEye,
            title: 'Comprehensive Eye Exams',
            description: 'Complete visual acuity, refraction, pupil reaction, and ocular health evaluations for all patients.',
        },
        {
            icon: TbEyeglass,
            title: 'Prescriptions & Glasses',
            description: 'Accurate spectacle Rx and specialized medication prescriptions issued directly by our eye doctor.',
        },
        {
            icon: FiClipboard,
            title: 'Follow-up Care',
            description: 'Structured post-exam monitoring, IOP pressure checks, and scheduled progress tracking.',
        },
    ]

    return (
        <div className='my-16 text-[#262626] md:mx-10 space-y-6'>
            <div className='text-center space-y-2'>
                <h2 className='text-3xl font-medium'>Our Clinical Services</h2>
                <p className='sm:w-1/2 mx-auto text-center text-sm text-gray-600'>
                    Comprehensive eye care services provided with care, precision, and modern clinical equipment.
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
