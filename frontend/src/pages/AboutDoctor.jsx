import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { FiArrowRight } from 'react-icons/fi'

const AboutDoctor = () => {
    const navigate = useNavigate()
    const { doctors, currencySymbol } = useContext(AppContext)

    const doctor = doctors && doctors.length > 0 ? doctors[0] : null

    if (!doctor) {
        return (
            <div className='flex items-center justify-center py-20 text-gray-500 text-sm'>
                Loading doctor information...
            </div>
        )
    }

    return (
        <div className='max-w-4xl mx-auto my-10 space-y-8'>
            {/* Header Title */}
            <div className='text-center space-y-2'>
                <h1 className='text-3xl font-bold text-gray-800'>Our Lead Eye Specialist</h1>
                <p className='text-sm text-gray-500 max-w-md mx-auto'>
                    Dedicated to providing expert ophthalmic care, precision refraction, and clinical eye treatments.
                </p>
            </div>

            {/* Doctor Detail Card */}
            <div className='bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm flex flex-col md:flex-row gap-8 items-start'>
                {/* Doctor Image */}
                <div className='w-full md:w-1/3 flex flex-col items-center gap-3'>
                    <img
                        className='w-56 h-56 rounded-2xl object-cover bg-[#EAEFFF] border-4 border-primary/20 shadow-md'
                        src={doctor.image}
                        alt={doctor.name}
                    />
                </div>

                {/* Doctor Info */}
                <div className='w-full md:w-2/3 space-y-4 text-gray-700'>
                    <div>
                        <h2 className='text-2xl font-bold text-gray-900'>{doctor.name}</h2>
                        <p className='text-primary font-medium text-base mt-0.5'>
                            {doctor.speciality} {doctor.degree ? `· ${doctor.degree}` : ''}
                        </p>
                        {doctor.experience && (
                            <p className='text-xs text-gray-500 mt-1 font-medium'>
                                Experience: <span className='text-gray-700'>{doctor.experience}</span>
                            </p>
                        )}
                    </div>

                    <hr className='border-gray-200' />

                    {/* About / Bio */}
                    {doctor.about && (
                        <div>
                            <p className='text-xs font-bold text-gray-500 uppercase tracking-wider mb-1'>About Doctor</p>
                            <p className='text-sm text-gray-600 leading-relaxed'>{doctor.about}</p>
                        </div>
                    )}

                    {/* Consultation Fee & Location */}
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border text-xs'>
                        <div>
                            <p className='font-bold text-gray-700 uppercase tracking-wider mb-1'>Consultation Fee</p>
                            <p className='text-base font-bold text-primary'>
                                {currencySymbol}{doctor.fees || 0}
                            </p>
                        </div>
                        {doctor.address && (
                            <div>
                                <p className='font-bold text-gray-700 uppercase tracking-wider mb-1'>Practice Address</p>
                                <p className='text-gray-600'>
                                    {typeof doctor.address === 'object'
                                        ? `${doctor.address.line1 || ''} ${doctor.address.line2 || ''}`
                                        : doctor.address}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Book Appointment CTA */}
                    <div className='pt-2'>
                        <button
                            onClick={() => navigate('/book-appointment-request')}
                            className='w-full sm:w-auto bg-primary text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-primary/90 transition-all shadow-md cursor-pointer inline-flex items-center justify-center gap-2'
                        >
                            <span>Book Appointment Now</span>
                            <FiArrowRight className='text-base' />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AboutDoctor
