import React, { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { DoctorContext } from '../../context/DoctorContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { FiPlus, FiX, FiArrowLeft, FiEye, FiCalendar, FiCheckCircle, FiUser, FiPhone, FiMapPin } from 'react-icons/fi'
import { TbEyeglass } from 'react-icons/tb'

const DoctorVisitDetails = () => {
    const { visitId } = useParams()
    const navigate = useNavigate()
    const { dToken, backendUrl } = useContext(DoctorContext)

    const [visitData, setVisitData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState('exam') // 'exam' | 'prescription' | 'followup' | 'close'

    // The eye examination workflow only applies to ophthalmology doctors
    const isEyeSpecialist = /ophthalm/i.test(visitData?.doctorId?.speciality || '')

    // Form states
    // 1. Eye Exam
    const [exam, setExam] = useState({
        visualAcuity: { OD: '', OS: '' },
        refraction: {
            OD: { sphere: '', cylinder: '', axis: '', add: '' },
            OS: { sphere: '', cylinder: '', axis: '', add: '' },
        },
        iop: { OD: '', OS: '' },
        pupilReaction: '',
        slitLampFindings: '',
        fundusFindings: '',
        octNotes: '',
        otherTests: '',
        clinicalImpression: '',
        recommendations: '',
    })

    // 2. Prescription
    const [medications, setMedications] = useState([
        { name: '', dose: '', frequency: '', duration: '' },
    ])
    const [spectacleRx, setSpectacleRx] = useState({
        OD: { sphere: '', cylinder: '', axis: '' },
        OS: { sphere: '', cylinder: '', axis: '' },
    })
    const [instructions, setInstructions] = useState('')
    const [validUntil, setValidUntil] = useState('')

    // 3. Follow-Up
    const [followUp, setFollowUp] = useState({
        dueDate: '',
        reason: '',
        priority: 'normal',
        notes: '',
    })

    // 4. Close Visit
    const [diagnosisSummary, setDiagnosisSummary] = useState('')
    const [doctorNotes, setDoctorNotes] = useState('')

    // Submitting states
    const [submittingExam, setSubmittingExam] = useState(false)
    const [submittingRx, setSubmittingRx] = useState(false)
    const [submittingFollowUp, setSubmittingFollowUp] = useState(false)
    const [submittingClose, setSubmittingClose] = useState(false)

    const getAuthHeaders = () => {
        const token = dToken || localStorage.getItem('dToken')
        return {
            dToken: token,
            Authorization: `Bearer ${token}`,
        }
    }

    const fetchVisitDetails = async () => {
        try {
            setLoading(true)
            const { data } = await axios.get(backendUrl + `/api/visit/${visitId}`, {
                headers: getAuthHeaders(),
            })

            if (data.success) {
                setVisitData(data.visit)
                if (data.visit.diagnosisSummary) setDiagnosisSummary(data.visit.diagnosisSummary)
                if (data.visit.doctorNotes) setDoctorNotes(data.visit.doctorNotes)

                if (data.examination) {
                    setExam((prev) => ({
                        ...prev,
                        ...data.examination,
                        visualAcuity: data.examination.visualAcuity || prev.visualAcuity,
                        refraction: data.examination.refraction || prev.refraction,
                        iop: data.examination.iop || prev.iop,
                    }))
                }
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || error.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (visitData && !isEyeSpecialist && activeTab === 'exam') {
            setActiveTab('prescription')
        }
    }, [visitData, isEyeSpecialist, activeTab])

    useEffect(() => {
        if (visitId) {
            fetchVisitDetails()
        }
    }, [visitId])

    // Medication handlers
    const handleAddMedication = () => {
        setMedications([...medications, { name: '', dose: '', frequency: '', duration: '' }])
    }

    const handleRemoveMedication = (index) => {
        setMedications(medications.filter((_, i) => i !== index))
    }

    const handleMedicationChange = (index, field, value) => {
        const updated = [...medications]
        updated[index][field] = value
        setMedications(updated)
    }

    // Submit actions
    const handleSaveExam = async (e) => {
        e.preventDefault()
        try {
            setSubmittingExam(true)
            const { data } = await axios.post(
                backendUrl + `/api/visit/${visitId}/exam`,
                exam,
                { headers: getAuthHeaders() }
            )

            if (data.success) {
                toast.success('Eye examination saved successfully')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || error.message)
        } finally {
            setSubmittingExam(false)
        }
    }

    const handleSavePrescription = async (e) => {
        e.preventDefault()
        try {
            setSubmittingRx(true)
            const payload = {
                medications: medications.filter((m) => m.name.trim() !== ''),
                spectacleRx,
                instructions,
                validUntil: validUntil || undefined,
            }

            const { data } = await axios.post(
                backendUrl + `/api/visit/${visitId}/prescription`,
                payload,
                { headers: getAuthHeaders() }
            )

            if (data.success) {
                toast.success('Prescription saved successfully')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || error.message)
        } finally {
            setSubmittingRx(false)
        }
    }

    const handleSaveFollowUp = async (e) => {
        e.preventDefault()
        if (!followUp.dueDate) {
            return toast.error('Due date is required for follow-up')
        }

        try {
            setSubmittingFollowUp(true)
            const { data } = await axios.post(
                backendUrl + `/api/visit/${visitId}/followup`,
                followUp,
                { headers: getAuthHeaders() }
            )

            if (data.success) {
                toast.success('Follow-up scheduled successfully')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || error.message)
        } finally {
            setSubmittingFollowUp(false)
        }
    }

    const handleCloseVisit = async (e) => {
        e.preventDefault()
        try {
            setSubmittingClose(true)
            const { data } = await axios.patch(
                backendUrl + `/api/visit/${visitId}/close`,
                { diagnosisSummary, doctorNotes },
                { headers: getAuthHeaders() }
            )

            if (data.success) {
                toast.success('Visit closed successfully')
                navigate('/doctor-open-visits')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || error.message)
        } finally {
            setSubmittingClose(false)
        }
    }

    const formatDate = (dateStr) => {
        if (!dateStr) return 'N/A'
        const d = new Date(dateStr)
        return isNaN(d.getTime()) ? dateStr : d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    }

    if (loading) {
        return <div className='w-full max-w-6xl m-5 p-8 text-center text-gray-500'>Loading visit details...</div>
    }

    if (!visitData) {
        return <div className='w-full max-w-6xl m-5 p-8 text-center text-red-500'>Visit not found.</div>
    }

    return (
        <div className='p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl'>
            {/* Top Navigation */}
            <div>
                <button
                    onClick={() => navigate('/doctor-open-visits')}
                    className='text-xs text-primary hover:text-primary/80 font-medium flex items-center gap-1.5 transition-colors cursor-pointer mb-1'
                >
                    <FiArrowLeft /> Back to Open Visits
                </button>
            </div>

            {/* Header info card */}
            <div className='bg-white border border-[#C9D8FF] rounded-xl p-6 shadow-sm space-y-4'>
                <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4'>
                    <div>
                        <div className='flex items-center gap-3 flex-wrap'>
                            <h2 className='text-2xl font-bold text-gray-800'>
                                {visitData.patientId?.name || 'Unknown Patient'}
                            </h2>
                            <span className='px-3 py-0.5 text-xs font-bold rounded-full bg-blue-50 text-primary border border-blue-200'>
                                {visitData.visitNo || 'Visit'}
                            </span>
                            <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${visitData.status === 'open' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-gray-100 text-gray-700 border-gray-200'}`}>
                                Status: {visitData.status}
                            </span>
                        </div>
                        <div className='flex items-center gap-4 text-xs text-gray-500 mt-2 flex-wrap'>
                            {visitData.patientId?.patientId && (
                                <span className='flex items-center gap-1'>
                                    <FiUser className='text-gray-400' /> ID: <strong className='text-gray-700'>{visitData.patientId.patientId}</strong>
                                </span>
                            )}
                            {visitData.patientId?.phone && (
                                <span className='flex items-center gap-1'>
                                    <FiPhone className='text-gray-400' /> {visitData.patientId.phone}
                                </span>
                            )}
                            {visitData.patientId?.gender && (
                                <span>Gender: <strong className='text-gray-700 capitalize'>{visitData.patientId.gender}</strong></span>
                            )}
                        </div>
                    </div>
                    <div className='text-xs text-gray-600 sm:text-right space-y-1'>
                        <p className='flex sm:justify-end items-center gap-1.5'>
                            <FiMapPin className='text-gray-400' />
                            <span>Branch: <strong className='text-gray-800'>{visitData.branchId?.name || 'N/A'}</strong></span>
                        </p>
                        <p className='flex sm:justify-end items-center gap-1.5'>
                            <FiCalendar className='text-gray-400' />
                            <span>Date: {formatDate(visitData.visitDate)}</span>
                        </p>
                    </div>
                </div>

                {visitData.chiefComplaint && (
                    <div className='text-xs text-gray-700 bg-amber-50/70 border border-amber-200 p-3 rounded-lg'>
                        <span className='font-semibold text-amber-900'>Chief Complaint:</span> <span className='text-amber-800'>{visitData.chiefComplaint}</span>
                    </div>
                )}
            </div>

            {/* Navigation Tabs */}
            <div className='flex border-b border-gray-200 bg-white rounded-t-xl overflow-x-auto shadow-2xs'>
                {isEyeSpecialist && (
                    <button
                        onClick={() => setActiveTab('exam')}
                        className={`flex items-center gap-2 px-6 py-3.5 text-xs font-semibold border-b-2 cursor-pointer transition-all whitespace-nowrap ${activeTab === 'exam' ? 'border-primary text-primary bg-blue-50/40' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50/50'}`}
                    >
                        <FiEye className='text-sm' />
                        <span>1. Eye Examination</span>
                    </button>
                )}
                <button
                    onClick={() => setActiveTab('prescription')}
                    className={`flex items-center gap-2 px-6 py-3.5 text-xs font-semibold border-b-2 cursor-pointer transition-all whitespace-nowrap ${activeTab === 'prescription' ? 'border-primary text-primary bg-blue-50/40' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50/50'}`}
                >
                    <TbEyeglass className='text-base' />
                    <span>{isEyeSpecialist ? '2.' : '1.'} Prescription</span>
                </button>
                <button
                    onClick={() => setActiveTab('followup')}
                    className={`flex items-center gap-2 px-6 py-3.5 text-xs font-semibold border-b-2 cursor-pointer transition-all whitespace-nowrap ${activeTab === 'followup' ? 'border-primary text-primary bg-blue-50/40' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50/50'}`}
                >
                    <FiCalendar className='text-sm' />
                    <span>{isEyeSpecialist ? '3.' : '2.'} Follow-Up</span>
                </button>
                <button
                    onClick={() => setActiveTab('close')}
                    className={`flex items-center gap-2 px-6 py-3.5 text-xs font-semibold border-b-2 cursor-pointer transition-all whitespace-nowrap ${activeTab === 'close' ? 'border-primary text-primary bg-blue-50/40' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50/50'}`}
                >
                    <FiCheckCircle className='text-sm' />
                    <span>{isEyeSpecialist ? '4.' : '3.'} Diagnosis & Close Visit</span>
                </button>
            </div>

            {/* Tab 1: Eye Examination */}
            {isEyeSpecialist && activeTab === 'exam' && (
                <form onSubmit={handleSaveExam} className='bg-white border border-t-0 border-gray-200 rounded-b-xl p-6 sm:p-8 shadow-sm space-y-6'>
                    <p className='text-base font-semibold text-gray-800 border-b pb-2'>Eye Examination Details</p>

                    {/* Visual Acuity & IOP */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        {/* Visual Acuity */}
                        <div className='space-y-3 p-4 bg-gray-50 rounded-lg border'>
                            <p className='text-xs font-bold text-gray-700 uppercase tracking-wider'>Visual Acuity</p>
                            <div className='grid grid-cols-2 gap-3'>
                                <div>
                                    <label className='block text-xs font-medium text-gray-600 mb-1'>OD (Right Eye)</label>
                                    <input
                                        type='text'
                                        value={exam.visualAcuity?.OD || ''}
                                        onChange={(e) => setExam({ ...exam, visualAcuity: { ...exam.visualAcuity, OD: e.target.value } })}
                                        placeholder='e.g. 6/6'
                                        className='w-full border rounded px-3 py-1.5 text-xs focus:outline-none focus:border-primary'
                                    />
                                </div>
                                <div>
                                    <label className='block text-xs font-medium text-gray-600 mb-1'>OS (Left Eye)</label>
                                    <input
                                        type='text'
                                        value={exam.visualAcuity?.OS || ''}
                                        onChange={(e) => setExam({ ...exam, visualAcuity: { ...exam.visualAcuity, OS: e.target.value } })}
                                        placeholder='e.g. 6/6'
                                        className='w-full border rounded px-3 py-1.5 text-xs focus:outline-none focus:border-primary'
                                    />
                                </div>
                            </div>
                        </div>

                        {/* IOP */}
                        <div className='space-y-3 p-4 bg-gray-50 rounded-lg border'>
                            <p className='text-xs font-bold text-gray-700 uppercase tracking-wider'>Intraocular Pressure (IOP)</p>
                            <div className='grid grid-cols-2 gap-3'>
                                <div>
                                    <label className='block text-xs font-medium text-gray-600 mb-1'>OD (mmHg)</label>
                                    <input
                                        type='number'
                                        step='any'
                                        value={exam.iop?.OD || ''}
                                        onChange={(e) => setExam({ ...exam, iop: { ...exam.iop, OD: e.target.value } })}
                                        placeholder='e.g. 15'
                                        className='w-full border rounded px-3 py-1.5 text-xs focus:outline-none focus:border-primary'
                                    />
                                </div>
                                <div>
                                    <label className='block text-xs font-medium text-gray-600 mb-1'>OS (mmHg)</label>
                                    <input
                                        type='number'
                                        step='any'
                                        value={exam.iop?.OS || ''}
                                        onChange={(e) => setExam({ ...exam, iop: { ...exam.iop, OS: e.target.value } })}
                                        placeholder='e.g. 15'
                                        className='w-full border rounded px-3 py-1.5 text-xs focus:outline-none focus:border-primary'
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Refraction */}
                    <div className='p-4 bg-gray-50 rounded-lg border space-y-3'>
                        <p className='text-xs font-bold text-gray-700 uppercase tracking-wider'>Refraction</p>
                        <div className='overflow-x-auto'>
                            <table className='w-full text-xs text-center border-collapse'>
                                <thead>
                                    <tr className='bg-gray-200 text-gray-700'>
                                        <th className='p-2 text-left'>Eye</th>
                                        <th className='p-2'>Sphere (SPH)</th>
                                        <th className='p-2'>Cylinder (CYL)</th>
                                        <th className='p-2'>Axis</th>
                                        <th className='p-2'>Add</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className='border-b'>
                                        <td className='p-2 font-semibold text-left'>Right Eye (OD)</td>
                                        <td className='p-1'>
                                            <input type='number' step='any' value={exam.refraction?.OD?.sphere || ''} onChange={(e) => setExam({ ...exam, refraction: { ...exam.refraction, OD: { ...exam.refraction.OD, sphere: e.target.value } } })} className='w-full border rounded px-2 py-1 text-center text-xs' />
                                        </td>
                                        <td className='p-1'>
                                            <input type='number' step='any' value={exam.refraction?.OD?.cylinder || ''} onChange={(e) => setExam({ ...exam, refraction: { ...exam.refraction, OD: { ...exam.refraction.OD, cylinder: e.target.value } } })} className='w-full border rounded px-2 py-1 text-center text-xs' />
                                        </td>
                                        <td className='p-1'>
                                            <input type='number' step='any' value={exam.refraction?.OD?.axis || ''} onChange={(e) => setExam({ ...exam, refraction: { ...exam.refraction, OD: { ...exam.refraction.OD, axis: e.target.value } } })} className='w-full border rounded px-2 py-1 text-center text-xs' />
                                        </td>
                                        <td className='p-1'>
                                            <input type='number' step='any' value={exam.refraction?.OD?.add || ''} onChange={(e) => setExam({ ...exam, refraction: { ...exam.refraction, OD: { ...exam.refraction.OD, add: e.target.value } } })} className='w-full border rounded px-2 py-1 text-center text-xs' />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className='p-2 font-semibold text-left'>Left Eye (OS)</td>
                                        <td className='p-1'>
                                            <input type='number' step='any' value={exam.refraction?.OS?.sphere || ''} onChange={(e) => setExam({ ...exam, refraction: { ...exam.refraction, OS: { ...exam.refraction.OS, sphere: e.target.value } } })} className='w-full border rounded px-2 py-1 text-center text-xs' />
                                        </td>
                                        <td className='p-1'>
                                            <input type='number' step='any' value={exam.refraction?.OS?.cylinder || ''} onChange={(e) => setExam({ ...exam, refraction: { ...exam.refraction, OS: { ...exam.refraction.OS, cylinder: e.target.value } } })} className='w-full border rounded px-2 py-1 text-center text-xs' />
                                        </td>
                                        <td className='p-1'>
                                            <input type='number' step='any' value={exam.refraction?.OS?.axis || ''} onChange={(e) => setExam({ ...exam, refraction: { ...exam.refraction, OS: { ...exam.refraction.OS, axis: e.target.value } } })} className='w-full border rounded px-2 py-1 text-center text-xs' />
                                        </td>
                                        <td className='p-1'>
                                            <input type='number' step='any' value={exam.refraction?.OS?.add || ''} onChange={(e) => setExam({ ...exam, refraction: { ...exam.refraction, OS: { ...exam.refraction.OS, add: e.target.value } } })} className='w-full border rounded px-2 py-1 text-center text-xs' />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Examination Text Fields */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 text-xs'>
                        <div>
                            <label className='block font-medium text-gray-700 mb-1'>Pupil Reaction</label>
                            <textarea rows='2' value={exam.pupilReaction} onChange={(e) => setExam({ ...exam, pupilReaction: e.target.value })} className='w-full border rounded p-2 focus:outline-none focus:border-primary' placeholder='Normal, sluggish, PERRLA...' />
                        </div>
                        <div>
                            <label className='block font-medium text-gray-700 mb-1'>Slit Lamp Findings</label>
                            <textarea rows='2' value={exam.slitLampFindings} onChange={(e) => setExam({ ...exam, slitLampFindings: e.target.value })} className='w-full border rounded p-2 focus:outline-none focus:border-primary' placeholder='Cornea, lens, anterior chamber...' />
                        </div>
                        <div>
                            <label className='block font-medium text-gray-700 mb-1'>Fundus Findings</label>
                            <textarea rows='2' value={exam.fundusFindings} onChange={(e) => setExam({ ...exam, fundusFindings: e.target.value })} className='w-full border rounded p-2 focus:outline-none focus:border-primary' placeholder='Optic disc, macula, vessels...' />
                        </div>
                        <div>
                            <label className='block font-medium text-gray-700 mb-1'>OCT Notes</label>
                            <textarea rows='2' value={exam.octNotes} onChange={(e) => setExam({ ...exam, octNotes: e.target.value })} className='w-full border rounded p-2 focus:outline-none focus:border-primary' placeholder='Retinal thickness, RNFL...' />
                        </div>
                        <div>
                            <label className='block font-medium text-gray-700 mb-1'>Other Tests</label>
                            <textarea rows='2' value={exam.otherTests} onChange={(e) => setExam({ ...exam, otherTests: e.target.value })} className='w-full border rounded p-2 focus:outline-none focus:border-primary' placeholder='Visual field, topography...' />
                        </div>
                        <div>
                            <label className='block font-medium text-gray-700 mb-1'>Clinical Impression</label>
                            <textarea rows='2' value={exam.clinicalImpression} onChange={(e) => setExam({ ...exam, clinicalImpression: e.target.value })} className='w-full border rounded p-2 focus:outline-none focus:border-primary' placeholder='Diagnosis impression...' />
                        </div>
                    </div>

                    <div>
                        <label className='block text-xs font-medium text-gray-700 mb-1'>Recommendations</label>
                        <textarea rows='2' value={exam.recommendations} onChange={(e) => setExam({ ...exam, recommendations: e.target.value })} className='w-full border rounded p-2 text-xs focus:outline-none focus:border-primary' placeholder='Patient guidance, lifestyle advice...' />
                    </div>

                    <button
                        type='submit'
                        disabled={submittingExam}
                        className='bg-primary text-white px-8 py-2.5 rounded-lg text-xs font-semibold hover:bg-primary/90 transition-all disabled:opacity-60 cursor-pointer'
                    >
                        {submittingExam ? 'Saving Exam...' : 'Save Eye Examination'}
                    </button>
                </form>
            )}

            {/* Tab 2: Prescription */}
            {activeTab === 'prescription' && (
                <form onSubmit={handleSavePrescription} className='bg-white border border-t-0 border-gray-200 rounded-b-xl p-6 sm:p-8 shadow-sm space-y-6'>
                    <p className='text-base font-semibold text-gray-800 border-b pb-2'>Prescription Details</p>

                    {/* Dynamic Medications List */}
                    <div className='space-y-3'>
                        <div className='flex items-center justify-between'>
                            <p className='text-xs font-bold text-gray-700 uppercase tracking-wider'>Medications</p>
                            <button
                                type='button'
                                onClick={handleAddMedication}
                                className='text-xs px-3 py-1 bg-blue-50 text-primary border border-blue-200 rounded hover:bg-blue-100 transition-all cursor-pointer font-medium flex items-center gap-1'
                            >
                                <FiPlus className='text-sm' />
                                <span>Add Medication</span>
                            </button>
                        </div>

                        {medications.map((med, index) => (
                            <div key={index} className='grid grid-cols-1 sm:grid-cols-4 gap-2 items-center bg-gray-50 p-3 rounded border'>
                                <input
                                    type='text'
                                    placeholder='Medication Name'
                                    value={med.name}
                                    onChange={(e) => handleMedicationChange(index, 'name', e.target.value)}
                                    className='border rounded px-2.5 py-1.5 text-xs focus:outline-none focus:border-primary'
                                />
                                <input
                                    type='text'
                                    placeholder='Dose (e.g. 1 drop)'
                                    value={med.dose}
                                    onChange={(e) => handleMedicationChange(index, 'dose', e.target.value)}
                                    className='border rounded px-2.5 py-1.5 text-xs focus:outline-none focus:border-primary'
                                />
                                <input
                                    type='text'
                                    placeholder='Frequency (e.g. 3x daily)'
                                    value={med.frequency}
                                    onChange={(e) => handleMedicationChange(index, 'frequency', e.target.value)}
                                    className='border rounded px-2.5 py-1.5 text-xs focus:outline-none focus:border-primary'
                                />
                                <div className='flex items-center gap-2'>
                                    <input
                                        type='text'
                                        placeholder='Duration (e.g. 7 days)'
                                        value={med.duration}
                                        onChange={(e) => handleMedicationChange(index, 'duration', e.target.value)}
                                        className='w-full border rounded px-2.5 py-1.5 text-xs focus:outline-none focus:border-primary'
                                    />
                                    {medications.length > 1 && (
                                        <button
                                            type='button'
                                            onClick={() => handleRemoveMedication(index)}
                                            className='text-red-500 hover:text-red-700 text-xs p-1 rounded hover:bg-red-50 transition-colors'
                                            title='Remove medication'
                                        >
                                            <FiX className='w-4 h-4' />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Spectacle Rx */}
                    {isEyeSpecialist && (
                    <div className='p-4 bg-gray-50 rounded-lg border space-y-3'>
                        <p className='text-xs font-bold text-gray-700 uppercase tracking-wider'>Spectacle Prescription (Optional)</p>
                        <div className='overflow-x-auto'>
                            <table className='w-full text-xs text-center border-collapse'>
                                <thead>
                                    <tr className='bg-gray-200 text-gray-700'>
                                        <th className='p-2 text-left'>Eye</th>
                                        <th className='p-2'>Sphere (SPH)</th>
                                        <th className='p-2'>Cylinder (CYL)</th>
                                        <th className='p-2'>Axis</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className='border-b'>
                                        <td className='p-2 font-semibold text-left'>Right Eye (OD)</td>
                                        <td className='p-1'>
                                            <input type='number' step='any' value={spectacleRx.OD?.sphere || ''} onChange={(e) => setSpectacleRx({ ...spectacleRx, OD: { ...spectacleRx.OD, sphere: e.target.value } })} className='w-full border rounded px-2 py-1 text-center text-xs' />
                                        </td>
                                        <td className='p-1'>
                                            <input type='number' step='any' value={spectacleRx.OD?.cylinder || ''} onChange={(e) => setSpectacleRx({ ...spectacleRx, OD: { ...spectacleRx.OD, cylinder: e.target.value } })} className='w-full border rounded px-2 py-1 text-center text-xs' />
                                        </td>
                                        <td className='p-1'>
                                            <input type='number' step='any' value={spectacleRx.OD?.axis || ''} onChange={(e) => setSpectacleRx({ ...spectacleRx, OD: { ...spectacleRx.OD, axis: e.target.value } })} className='w-full border rounded px-2 py-1 text-center text-xs' />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className='p-2 font-semibold text-left'>Left Eye (OS)</td>
                                        <td className='p-1'>
                                            <input type='number' step='any' value={spectacleRx.OS?.sphere || ''} onChange={(e) => setSpectacleRx({ ...spectacleRx, OS: { ...spectacleRx.OS, sphere: e.target.value } })} className='w-full border rounded px-2 py-1 text-center text-xs' />
                                        </td>
                                        <td className='p-1'>
                                            <input type='number' step='any' value={spectacleRx.OS?.cylinder || ''} onChange={(e) => setSpectacleRx({ ...spectacleRx, OS: { ...spectacleRx.OS, cylinder: e.target.value } })} className='w-full border rounded px-2 py-1 text-center text-xs' />
                                        </td>
                                        <td className='p-1'>
                                            <input type='number' step='any' value={spectacleRx.OS?.axis || ''} onChange={(e) => setSpectacleRx({ ...spectacleRx, OS: { ...spectacleRx.OS, axis: e.target.value } })} className='w-full border rounded px-2 py-1 text-center text-xs' />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    )}

                    {/* Instructions & Valid Until */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 text-xs'>
                        <div>
                            <label className='block font-medium text-gray-700 mb-1'>Special Instructions</label>
                            <textarea
                                rows='2'
                                value={instructions}
                                onChange={(e) => setInstructions(e.target.value)}
                                placeholder='Take after food, avoid bright sunlight...'
                                className='w-full border rounded p-2 focus:outline-none focus:border-primary'
                            />
                        </div>
                        <div>
                            <label className='block font-medium text-gray-700 mb-1'>Valid Until Date</label>
                            <input
                                type='date'
                                value={validUntil}
                                onChange={(e) => setValidUntil(e.target.value)}
                                className='w-full border rounded p-2 focus:outline-none focus:border-primary'
                            />
                        </div>
                    </div>

                    <button
                        type='submit'
                        disabled={submittingRx}
                        className='bg-primary text-white px-8 py-2.5 rounded-lg text-xs font-semibold hover:bg-primary/90 transition-all disabled:opacity-60 cursor-pointer'
                    >
                        {submittingRx ? 'Saving Prescription...' : 'Save Prescription'}
                    </button>
                </form>
            )}

            {/* Tab 3: Follow-Up */}
            {activeTab === 'followup' && (
                <form onSubmit={handleSaveFollowUp} className='bg-white border border-t-0 border-gray-200 rounded-b-xl p-6 sm:p-8 shadow-sm space-y-4 text-xs'>
                    <p className='text-base font-semibold text-gray-800 border-b pb-2'>Schedule Follow-Up Visit</p>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <div>
                            <label className='block font-medium text-gray-700 mb-1'>Due Date (Required)</label>
                            <input
                                type='date'
                                value={followUp.dueDate}
                                onChange={(e) => setFollowUp({ ...followUp, dueDate: e.target.value })}
                                className='w-full border rounded p-2 focus:outline-none focus:border-primary'
                                required
                            />
                        </div>
                        <div>
                            <label className='block font-medium text-gray-700 mb-1'>Priority Level</label>
                            <select
                                value={followUp.priority}
                                onChange={(e) => setFollowUp({ ...followUp, priority: e.target.value })}
                                className='w-full border rounded p-2 focus:outline-none focus:border-primary'
                            >
                                <option value='low'>Low</option>
                                <option value='normal'>Normal</option>
                                <option value='high'>High</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className='block font-medium text-gray-700 mb-1'>Reason for Follow-Up</label>
                        <input
                            type='text'
                            value={followUp.reason}
                            onChange={(e) => setFollowUp({ ...followUp, reason: e.target.value })}
                            placeholder='e.g. IOP re-check, Fundus evaluation'
                            className='w-full border rounded p-2 focus:outline-none focus:border-primary'
                        />
                    </div>

                    <div>
                        <label className='block font-medium text-gray-700 mb-1'>Additional Notes</label>
                        <textarea
                            rows='3'
                            value={followUp.notes}
                            onChange={(e) => setFollowUp({ ...followUp, notes: e.target.value })}
                            placeholder='Instructions for receptionist or patient...'
                            className='w-full border rounded p-2 focus:outline-none focus:border-primary'
                        />
                    </div>

                    <button
                        type='submit'
                        disabled={submittingFollowUp}
                        className='bg-primary text-white px-8 py-2.5 rounded-lg text-xs font-semibold hover:bg-primary/90 transition-all disabled:opacity-60 cursor-pointer'
                    >
                        {submittingFollowUp ? 'Scheduling...' : 'Schedule Follow-Up'}
                    </button>
                </form>
            )}

            {/* Tab 4: Diagnosis & Close Visit */}
            {activeTab === 'close' && (
                <form onSubmit={handleCloseVisit} className='bg-white border border-t-0 border-gray-200 rounded-b-xl p-6 sm:p-8 shadow-sm space-y-4 text-xs'>
                    <p className='text-base font-semibold text-gray-800 border-b pb-2'>Final Diagnosis & Close Visit</p>

                    <div>
                        <label className='block font-medium text-gray-700 mb-1'>Diagnosis Summary</label>
                        <textarea
                            rows='3'
                            value={diagnosisSummary}
                            onChange={(e) => setDiagnosisSummary(e.target.value)}
                            placeholder='Final clinical diagnosis (e.g. Myopia with Astigmatism)...'
                            className='w-full border rounded p-2 focus:outline-none focus:border-primary'
                        />
                    </div>

                    <div>
                        <label className='block font-medium text-gray-700 mb-1'>Doctor Notes</label>
                        <textarea
                            rows='3'
                            value={doctorNotes}
                            onChange={(e) => setDoctorNotes(e.target.value)}
                            placeholder='Internal clinical notes...'
                            className='w-full border rounded p-2 focus:outline-none focus:border-primary'
                        />
                    </div>

                    <div className='pt-2'>
                        <button
                            type='submit'
                            disabled={submittingClose || visitData.status === 'closed'}
                            className='bg-green-600 text-white px-8 py-2.5 rounded-lg text-xs font-semibold hover:bg-green-700 transition-all disabled:opacity-60 cursor-pointer'
                        >
                            {submittingClose ? 'Closing Visit...' : visitData.status === 'closed' ? 'Visit Already Closed' : 'Close Visit & Finish'}
                        </button>
                    </div>
                </form>
            )}
        </div>
    )
}

export default DoctorVisitDetails
