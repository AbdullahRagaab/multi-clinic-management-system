import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const TopDoctors = () => {
    const navigate = useNavigate()
    const { doctors } = useContext(AppContext)

    const list = (doctors || []).slice(0, 3)

    return (
        <div className='flex flex-col items-center gap-4 my-16 text-[#262626] md:mx-10'>
            <h1 className='text-3xl font-medium'>Our Doctors</h1>
            <p className='sm:w-1/3 text-center text-sm text-gray-600'>
                Meet the specialists available at Clinova and book the doctor you need.
            </p>

            {list.length > 0 ? (
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full pt-4'>
                    {list.map((doctor) => (
                        <div
                            key={doctor._id}
                            onClick={() => { navigate(`/appointment/${doctor._id}`); scrollTo(0, 0) }}
                            className='border border-[#C9D8FF] rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 bg-white flex flex-col items-center p-6 gap-4'
                        >
                            {doctor.image
                                ? <img
                                    className='w-28 h-28 rounded-full object-cover bg-[#EAEFFF] border-2 border-primary/20'
                                    src={doctor.image}
                                    alt={doctor.name}
                                  />
                                : <div className='w-28 h-28 rounded-full bg-[#EAEFFF] border-2 border-primary/20 flex items-center justify-center text-3xl font-semibold text-primary'>
                                    {(doctor.name || '?').trim().charAt(0).toUpperCase()}
                                  </div>
                            }
                            <div className='text-center space-y-1.5'>
                                <p className='text-lg font-bold text-[#262626]'>{doctor.name}</p>
                                <p className='text-sm text-primary font-medium'>
                                    {doctor.speciality} {doctor.degree ? `· ${doctor.degree}` : ''}
                                </p>
                                {doctor.experience && (
                                    <p className='text-xs text-gray-500'>{doctor.experience} experience</p>
                                )}
                            </div>
                            <button className='mt-2 bg-primary text-white text-xs px-5 py-2 rounded-full font-medium hover:bg-primary/90 transition-all'>
                                Book Appointment
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <div className='text-center py-8 text-gray-400 text-sm'>
                    Loading doctors...
                </div>
            )}

            <button
                onClick={() => { navigate('/doctors'); scrollTo(0, 0) }}
                className='bg-[#EAEFFF] text-gray-700 px-10 py-3 rounded-full mt-4 cursor-pointer font-medium hover:bg-primary hover:text-white transition-all text-sm'
            >
                View All Doctors
            </button>
        </div>
    )
}

export default TopDoctors
