import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { DoctorContext } from '../../context/DoctorContext'
import { AdminContext } from '../../context/AdminContext'
import { FiGrid, FiCalendar, FiActivity, FiUser, FiUserPlus, FiUsers } from 'react-icons/fi'

const Sidebar = () => {
    const { dToken } = useContext(DoctorContext)
    const { aToken } = useContext(AdminContext)

    const navItemClass = ({ isActive }) =>
        `flex items-center gap-3.5 px-3 md:px-4 py-3 my-1 rounded-xl text-sm transition-all font-medium cursor-pointer ${
            isActive
                ? 'bg-blue-50 text-primary font-semibold shadow-xs'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
        }`

    return (
        <aside className='min-h-[calc(100vh-61px)] bg-white border-r border-gray-200 py-4 px-2 sm:px-3 w-16 md:w-64 shrink-0 select-none'>
            {aToken && (
                <ul className='space-y-1'>
                    <NavLink to='/admin-dashboard' className={navItemClass}>
                        <FiGrid className='text-lg shrink-0' />
                        <p className='hidden md:block'>Dashboard</p>
                    </NavLink>
                    <NavLink to='/all-appointments' className={navItemClass}>
                        <FiCalendar className='text-lg shrink-0' />
                        <p className='hidden md:block'>Appointments</p>
                    </NavLink>
                    <NavLink to='/add-doctor' className={navItemClass}>
                        <FiUserPlus className='text-lg shrink-0' />
                        <p className='hidden md:block'>Add Doctor</p>
                    </NavLink>
                    <NavLink to='/add-receptionist' className={navItemClass}>
                        <FiUserPlus className='text-lg shrink-0' />
                        <p className='hidden md:block'>Add Receptionist</p>
                    </NavLink>
                    <NavLink to='/doctor-list' className={navItemClass}>
                        <FiUsers className='text-lg shrink-0' />
                        <p className='hidden md:block'>Doctors List</p>
                    </NavLink>
                </ul>
            )}

            {dToken && (
                <ul className='space-y-1'>
                    <NavLink to='/doctor-dashboard' className={navItemClass}>
                        <FiGrid className='text-lg shrink-0' />
                        <p className='hidden md:block'>Dashboard</p>
                    </NavLink>
                    <NavLink to='/doctor-appointments' className={navItemClass}>
                        <FiCalendar className='text-lg shrink-0' />
                        <p className='hidden md:block'>Appointments</p>
                    </NavLink>
                    <NavLink to='/doctor-open-visits' className={navItemClass}>
                        <FiActivity className='text-lg shrink-0' />
                        <p className='hidden md:block'>Open Visits</p>
                    </NavLink>
                    <NavLink to='/doctor-profile' className={navItemClass}>
                        <FiUser className='text-lg shrink-0' />
                        <p className='hidden md:block'>Profile</p>
                    </NavLink>
                </ul>
            )}
        </aside>
    )
}

export default Sidebar
