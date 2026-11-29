import React from 'react'
import { useTranslation } from 'react-i18next'

// Public sales page for doctors and clinic owners: /for-doctors
// Arabic when the site language is Arabic, English otherwise.
// NOTE: prices are the owner's introductory offer; confirm before publishing.
const ForDoctors = () => {
    const { i18n } = useTranslation()
    const ar = i18n.language === 'ar'

    const t = ar ? {
        dir: 'rtl',
        badge: 'للدكاترة وأصحاب العيادات',
        h1: 'عيادتك كلها في مكان واحد',
        sub: 'Clinova بيدير الحجوزات والمرضى والروشتات والمتابعات، ليك وللاستقبال وللمرضى. جاهز يشتغل في يوم واحد.',
        cta: 'اطلب نسختك',
        feats: [
            ['حجوزات أونلاين', 'المرضى يحجزوا من الموقع، والاستقبال يأكد أو يرفض بطلب واحد.'],
            ['ملف لكل مريض', 'زيارات وروشتات ومتابعات محفوظة، تشوفها قبل ما المريض يدخل.'],
            ['بوابة استقبال جاهزة', 'طلبات الحجز والمواعيد المؤكدة في شاشة واحدة.'],
            ['أكتر من فرع', 'دكاترة وفروع وحجوزات كل فرع لوحده، ولوحة تحكم واحدة ليك.'],
            ['٦ لغات', 'عربي وإنجليزي وفرنسي وألماني وإيطالي وإسباني، من غير أي إعداد.'],
            ['بدون تطبيقات', 'شغال من المتصفح على الموبايل والكمبيوتر.'],
        ],
        pricingH: 'الأسعار',
        pricingNote: 'أسعار افتتاحية، قابلة للتعديل',
        plans: [
            { name: 'عيادة واحدة', price: '٢٥٠', unit: 'جنيه / شهر', pts: ['دكتور واحد', 'حجوزات ومرضى بلا حدود', 'بوابة الاستقبال'] },
            { name: 'عيادة + استقبال', price: '٥٠٠', unit: 'جنيه / شهر', pts: ['حتى ٣ دكاترة', 'حسابات استقبال', 'روشتات ومتابعات'], hot: true },
            { name: 'سلسلة عيادات', price: '١٢٠٠', unit: 'جنيه / شهر', pts: ['فروع متعددة', 'دكاترة بلا حدود', 'لوحة تحكم كاملة'] },
        ],
        contactH: 'جاهز تبدأ؟',
        contactP: 'كلمنا وهنجهزلك نسخة تجريبية على بيانات عيادتك.',
        email: 'إيميل',
    } : {
        dir: 'ltr',
        badge: 'For doctors and clinic owners',
        h1: 'Your whole clinic in one place',
        sub: 'Clinova runs bookings, patients, prescriptions and follow-ups for you, your reception and your patients. Live in one day.',
        cta: 'Get your clinic online',
        feats: [
            ['Online booking', 'Patients book on your site; reception approves or declines in one tap.'],
            ['A record for every patient', 'Visits, prescriptions and follow-ups saved and ready before the patient walks in.'],
            ['Reception portal', 'Requests and confirmed appointments on one screen.'],
            ['Multiple branches', 'Doctors, branches and bookings per branch, one dashboard for you.'],
            ['6 languages', 'Arabic, English, French, German, Italian and Spanish out of the box.'],
            ['No apps to install', 'Runs in the browser on phone and desktop.'],
        ],
        pricingH: 'Pricing',
        pricingNote: 'Introductory pricing, subject to change',
        plans: [
            { name: 'Single clinic', price: '250', unit: 'EGP / month', pts: ['1 doctor', 'Unlimited bookings and patients', 'Reception portal'] },
            { name: 'Clinic + reception', price: '500', unit: 'EGP / month', pts: ['Up to 3 doctors', 'Receptionist accounts', 'Prescriptions and follow-ups'], hot: true },
            { name: 'Clinic chain', price: '1200', unit: 'EGP / month', pts: ['Multiple branches', 'Unlimited doctors', 'Full admin dashboard'] },
        ],
        contactH: 'Ready to start?',
        contactP: 'Message us and we will set up a trial with your clinic data.',
        email: 'Email',
    }

    return (
        <div dir={t.dir} className='pb-16'>
            <div className='bg-primary rounded-lg px-6 md:px-14 py-16 text-center text-white'>
                <p className='text-sm font-medium bg-white/20 inline-block px-4 py-1 rounded-full mb-6'>{t.badge}</p>
                <h1 className='text-3xl md:text-5xl font-semibold leading-tight'>{t.h1}</h1>
                <p className='mt-5 text-white/90 max-w-2xl mx-auto text-sm md:text-base'>{t.sub}</p>
                <a href='#contact' className='inline-block bg-white text-primary font-medium px-10 py-3 rounded-full mt-8 hover:scale-105 transition-all'>{t.cta}</a>
            </div>

            <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14'>
                {t.feats.map(([h, p]) => (
                    <div key={h} className='border border-[#C9D8FF] rounded-xl p-6 hover:shadow-md transition-all'>
                        <p className='font-semibold text-lg text-[#262626]'>{h}</p>
                        <p className='text-sm text-gray-500 mt-2'>{p}</p>
                    </div>
                ))}
            </div>

            <div className='mt-16 text-center'>
                <h2 className='text-3xl font-medium text-[#262626]'>{t.pricingH}</h2>
                <p className='text-sm text-gray-400 mt-2'>{t.pricingNote}</p>
            </div>
            <div className='grid sm:grid-cols-3 gap-6 mt-8 max-w-4xl mx-auto'>
                {t.plans.map((pl) => (
                    <div key={pl.name} className={`rounded-2xl p-6 border ${pl.hot ? 'border-primary shadow-lg scale-105' : 'border-gray-200'} bg-white text-center`}>
                        <p className='font-semibold text-lg'>{pl.name}</p>
                        <p className='mt-4'><span className='text-4xl font-bold text-primary'>{pl.price}</span> <span className='text-sm text-gray-500'>{pl.unit}</span></p>
                        <ul className='text-sm text-gray-600 mt-5 space-y-2'>
                            {pl.pts.map((pt) => <li key={pt}>{pt}</li>)}
                        </ul>
                    </div>
                ))}
            </div>

            <div id='contact' className='mt-16 bg-[#F5F7FF] rounded-2xl p-10 text-center'>
                <h2 className='text-2xl font-medium text-[#262626]'>{t.contactH}</h2>
                <p className='text-sm text-gray-500 mt-3'>{t.contactP}</p>
                <a href='mailto:abdullahragab460@gmail.com' className='inline-block bg-primary text-white px-8 py-3 rounded-full mt-6 text-sm font-medium'>
                    {t.email}: abdullahragab460@gmail.com
                </a>
            </div>
        </div>
    )
}

export default ForDoctors
