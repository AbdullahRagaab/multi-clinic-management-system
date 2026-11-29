import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10  mt-40 text-sm'>

        <div>
          <img className='mb-5 w-40' src={assets.clinovaLogo} alt="Clinova" />
          <p className='w-full md:w-2/3 text-gray-600 leading-6'>
            Clinova brings our clinic branches, doctors and appointments together in one place: request an appointment,
            keep your visit records, and follow up with the right doctor.
          </p>
        </div>

        <div>
          <p className='text-xl font-medium mb-5'>COMPANY</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li><Link to='/' className='hover:text-primary'>Home</Link></li>
            <li><Link to='/our-doctor' className='hover:text-primary'>Our Doctors</Link></li>
            <li><Link to='/book-appointment-request' className='hover:text-primary'>Request Appointment</Link></li>
            <li><Link to='/about' className='hover:text-primary'>About</Link></li>
            <li><Link to='/contact' className='hover:text-primary'>Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li><a href='mailto:abdullahragab460@gmail.com' className='hover:text-primary'>abdullahragab460@gmail.com</a></li>
            <li><Link to='/contact' className='hover:text-primary'>Branch addresses and phone numbers</Link></li>
          </ul>
        </div>

      </div>

      <div>
        <hr />
        <p className="py-5 text-sm text-center">
          Copyright {year} @ Clinova - All Rights Reserved.
        </p>
      </div>

    </div>
  )
}

export default Footer
