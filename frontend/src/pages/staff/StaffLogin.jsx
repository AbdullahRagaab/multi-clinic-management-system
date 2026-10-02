import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const StaffLogin = () => {
    const navigate = useNavigate()
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [mode, setMode] = useState('login') // 'login' | 'signup'
    const [loading, setLoading] = useState(false)
    const [branches, setBranches] = useState([])

    // Form fields
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [phone, setPhone] = useState('')
    const [branchId, setBranchId] = useState('')

    // Fetch branches for signup dropdown
    const fetchBranches = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/branch/list')
            if (data.success && data.branches) {
                setBranches(data.branches)
                if (data.branches.length > 0) {
                    setBranchId(data.branches[0]._id)
                }
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchBranches()
    }, [])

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

    const handleSignupSubmit = async (e) => {
        e.preventDefault()

        if (!name || !email || !password || !branchId) {
            toast.error('Please fill in all required fields (Name, Email, Password, Branch)')
            return
        }

        try {
            setLoading(true)
            const { data } = await axios.post(backendUrl + '/api/staff/register', {
                name,
                email,
                password,
                phone,
                branchId,
            })

            if (data.success) {
                localStorage.setItem('staffToken', data.token)
                localStorage.setItem('staffRole', data.role)
                localStorage.setItem('staffName', data.name)
                toast.success(`Account created! Welcome, ${data.name}!`)
                navigate('/staff/dashboard')
            } else {
                toast.error(data.message || 'Registration failed')
            }
        } catch (error) {
            console.log(error)
            const msg = error.response?.data?.message || error.message
            toast.error(msg || 'Registration failed')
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
                        {mode === 'login' ? 'Sign in to access your receptionist dashboard' : 'Create a new receptionist account'}
                    </p>
                </div>

                {/* Mode Toggle Tabs */}
                <div className='flex border-b mb-6'>
                    <button
                        type='button'
                        onClick={() => setMode('login')}
                        className={`flex-1 py-2 text-center text-sm font-medium border-b-2 transition-all cursor-pointer ${mode === 'login' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                    >
                        Login
                    </button>
                    <button
                        type='button'
                        onClick={() => setMode('signup')}
                        className={`flex-1 py-2 text-center text-sm font-medium border-b-2 transition-all cursor-pointer ${mode === 'signup' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                    >
                        Sign Up
                    </button>
                </div>

                {/* Login Form */}
                {mode === 'login' && (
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

                {/* Signup Form */}
                {mode === 'signup' && (
                    <form onSubmit={handleSignupSubmit} className='flex flex-col gap-3 text-xs'>
                        <div>
                            <label className='block font-medium text-gray-700 mb-1' htmlFor='signup-name'>
                                Full Name
                            </label>
                            <input
                                id='signup-name'
                                type='text'
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder='Jane Doe'
                                className='w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary'
                                required
                            />
                        </div>

                        <div>
                            <label className='block font-medium text-gray-700 mb-1' htmlFor='signup-email'>
                                Email Address
                            </label>
                            <input
                                id='signup-email'
                                type='email'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder='receptionist@clinic.com'
                                className='w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary'
                                required
                            />
                        </div>

                        <div>
                            <label className='block font-medium text-gray-700 mb-1' htmlFor='signup-password'>
                                Password
                            </label>
                            <input
                                id='signup-password'
                                type='password'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder='••••••••'
                                className='w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary'
                                required
                            />
                        </div>

                        <div>
                            <label className='block font-medium text-gray-700 mb-1' htmlFor='signup-phone'>
                                Phone Number (Optional)
                            </label>
                            <input
                                id='signup-phone'
                                type='tel'
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder='+1 234 567 8900'
                                className='w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary'
                            />
                        </div>

                        <div>
                            <label className='block font-medium text-gray-700 mb-1' htmlFor='signup-branch'>
                                Assigned Clinic Branch
                            </label>
                            <select
                                id='signup-branch'
                                value={branchId}
                                onChange={(e) => setBranchId(e.target.value)}
                                className='w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary bg-white'
                                required
                            >
                                {branches.length === 0 ? (
                                    <option value=''>Loading branches...</option>
                                ) : (
                                    branches.map((b) => (
                                        <option key={b._id} value={b._id}>
                                            {b.name} {b.address ? `(${typeof b.address === 'object' ? b.address.line1 : b.address})` : ''}
                                        </option>
                                    ))
                                )}
                            </select>
                        </div>

                        <button
                            type='submit'
                            disabled={loading}
                            className='w-full bg-primary text-white py-2.5 rounded-lg text-xs font-semibold hover:bg-primary/90 transition-all disabled:opacity-60 disabled:cursor-not-allowed mt-3 cursor-pointer'
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    )
}

export default StaffLogin
