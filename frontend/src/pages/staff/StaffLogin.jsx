import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const StaffLogin = () => {
    const navigate = useNavigate()
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [loading, setLoading] = useState(false)

    // Form fields
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleLoginSubmit = async (e) => {
        e.preventDefault()

        if (!email || !password) {
            toast.error('Please enter email and password')
            return
        }

        try {
            setLoading(true)
            const { data } = await axios.post(backendUrl + '/api/staff/login', { email, password })

            if (data.success) {
                localStorage.setItem('staffToken', data.token)
                localStorage.setItem('staffRole', data.role)
                localStorage.setItem('staffName', data.name)
                toast.success(`Welcome, ${data.name}!`)
                navigate('/staff/dashboard')
            } else {
                toast.error(data.message || 'Login failed')
            }
        } catch (error) {
            console.log(error)
            const msg = error.response?.data?.message || error.message
            toast.error(msg || 'Invalid credentials')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='min-h-[80vh] flex items-center justify-center px-4 py-8'>
            <div className='w-full max-w-md border rounded-xl p-8 shadow-sm bg-white'>
                {/* Header */}
                <div className='mb-6 text-center space-y-1'>
                    <p className='text-2xl font-semibold text-gray-800'>Staff Portal</p>
                    <p className='text-xs text-gray-500'>
                        Sign in to access your receptionist dashboard
                    </p>
                </div>

                {/* Login Form */}
                    <form onSubmit={handleLoginSubmit} className='flex flex-col gap-4'>
                        <div>
                            <label className='block text-xs font-medium text-gray-700 mb-1' htmlFor='login-email'>
                                Email Address
                            </label>
                            <input
                                id='login-email'
                                type='email'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder='receptionist@clinic.com'
                                className='w-full border border-gray-300 rounded-lg px-4 py-2 text-xs focus:outline-none focus:border-primary'
                                required
                            />
                        </div>

                        <div>
                            <label className='block text-xs font-medium text-gray-700 mb-1' htmlFor='login-password'>
                                Password
                            </label>
                            <input
                                id='login-password'
                                type='password'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder='••••••••'
                                className='w-full border border-gray-300 rounded-lg px-4 py-2 text-xs focus:outline-none focus:border-primary'
                                required
                            />
                        </div>

                        <button
                            type='submit'
                            disabled={loading}
                            className='w-full bg-primary text-white py-2.5 rounded-lg text-xs font-semibold hover:bg-primary/90 transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-2 cursor-pointer'
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>
                )}

            </div>
        </div>
    )
}

export default StaffLogin
