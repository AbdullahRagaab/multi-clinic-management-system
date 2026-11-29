import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AdminContext } from '../../context/AdminContext'
import { useTranslation } from 'react-i18next'
import { dbLabel } from '../../i18n/helpers'
import ImageCropper from '../../components/ImageCropper'
import { toastApiError } from '../../utils/apiError'

const DoctorsList = () => {

    const { doctors, changeAvailability, aToken, getAllDoctors } = useContext(AdminContext)
    const { t } = useTranslation()
    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const [photoDoc, setPhotoDoc] = useState(null) // { id, file }
    const [busy, setBusy] = useState(false)

    const savePhoto = async (file) => {
        const docId = photoDoc.id
        setPhotoDoc(null)
        try {
            setBusy(true)
            const formData = new FormData()
            formData.append('docId', docId)
            formData.append('image', file)
            const { data } = await axios.post(backendUrl + '/api/admin/doctor-photo', formData, { headers: { aToken } })
            if (data.success) {
                toast.success(t('doctorsList.photoUpdated'))
                getAllDoctors()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toastApiError(error)
        } finally {
            setBusy(false)
        }
    }

    useEffect(() => {
        if (aToken) {
            getAllDoctors()
        }
    }, [aToken])

    return (
        <div className='m-5 max-h-[90vh] overflow-y-scroll'>
            <h1 className='text-lg font-medium'>{t('doctorsList.heading')}</h1>
            <div className='w-full flex flex-wrap gap-4 pt-5 gap-y-6'>
                {doctors.map((item, index) => (
                    <div className='border border-[#C9D8FF] rounded-xl max-w-56 overflow-hidden cursor-pointer group bg-white' key={index}>
                        <img className='bg-[#EAEFFF] group-hover:bg-primary transition-all duration-500' src={item.image} alt="" />
                        <div className='p-4'>
                            <p className='text-[#262626] text-lg font-medium'>{item.name}</p>
                            <p className='text-[#5C5C5C] text-sm'>{dbLabel(t, item.speciality)}</p>
                            <label className='mt-1 block text-xs text-primary underline cursor-pointer'>
                                {t('doctorsList.changePhoto')}
                                <input type='file' accept='image/*' hidden disabled={busy} onChange={(e) => { const f = e.target.files[0]; if (f) setPhotoDoc({ id: item._id, file: f }); e.target.value = '' }} />
                            </label>
                            <div className='mt-2 flex items-center gap-1 text-sm'>
                                <input onChange={() => changeAvailability(item._id)} type="checkbox" checked={item.available} />
                                <p>{t('common.available')}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {photoDoc && <ImageCropper file={photoDoc.file} onCancel={() => setPhotoDoc(null)} onApply={savePhoto} />}
        </div>
    )
}

export default DoctorsList
