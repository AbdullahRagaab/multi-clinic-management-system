import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { AppContext } from '../context/AppContext'

const Contact = () => {
  const { backendUrl } = useContext(AppContext)
  const [branches, setBranches] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadBranches = async () => {
      try {
        const { data } = await axios.get(backendUrl + '/api/branch/list')
        if (data.success) {
          setBranches(data.branches || [])
        }
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }
    loadBranches()
  }, [backendUrl])

  const branchAddress = (branch) => {
    if (!branch.address) return ''
    if (typeof branch.address === 'object') {
      return [branch.address.line1, branch.address.line2].filter(Boolean).join(', ')
    }
    return branch.address
  }

  return (
    <div>

      <div className='text-center text-2xl pt-10 text-[#707070]'>
        <p>CONTACT <span className='text-gray-700 font-semibold'>US</span></p>
      </div>

      <div className='my-10 flex flex-col justify-center gap-10 mb-28 text-sm'>
        <div className='flex flex-col gap-6 max-w-3xl mx-auto w-full'>
          <p className='font-semibold text-lg text-gray-600'>OUR BRANCHES</p>

          {loading ? (
            <p className='text-gray-500'>Loading branches...</p>
          ) : branches.length === 0 ? (
            <p className='text-gray-500'>Branch details are not available yet.</p>
          ) : (
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 w-full'>
              {branches.map((branch) => (
                <div key={branch._id} className='border rounded-xl p-5 text-gray-600 space-y-1'>
                  <p className='font-semibold text-gray-800'>{branch.name}</p>
                  {branchAddress(branch) && <p>{branchAddress(branch)}</p>}
                  {branch.phone && <p>Tel: {branch.phone}</p>}
                </div>
              ))}
            </div>
          )}

          <p className='text-gray-500'>
            You can also email us at{' '}
            <a href='mailto:abdullahragab460@gmail.com' className='text-primary hover:underline'>abdullahragab460@gmail.com</a>
          </p>

          <p className='text-gray-500'>
            To book a visit, use the Request Appointment page, pick the branch and the doctor, and send your preferred date and time.
          </p>

          <Link
            to='/book-appointment-request'
            className='border border-black px-8 py-4 text-sm text-center hover:bg-black hover:text-white transition-all duration-500 w-fit'
          >
            Request Appointment
          </Link>
        </div>
      </div>

    </div>
  )
}

export default Contact
