import { useState } from 'react';

const STORAGE_KEY = 'dps_kayakuchi_admissions';

const STEPS = [
    {
        number: '01',
        title: 'Online Application',
        desc: 'Submit the online admission form with student and parent details in under 3 minutes.'
    },
    {
        number: '02',
        title: 'Campus Tour',
        desc: 'Schedule a visit to explore our smart classrooms, labs, library, and sports facilities.'
    },
    {
        number: '03',
        title: 'Student Interaction',
        desc: 'An informal interaction session for the student and parents with the Principal or Academic Head.'
    },
    {
        number: '04',
        title: 'Verification & Enrollment',
        desc: 'Complete final admission by verifying original documents and confirming seat registration.'
    }
];

const GRADE_OPTIONS = [
    'LKG', 'UKG',
    'Class I', 'Class II', 'Class III', 'Class IV', 'Class V',
    'Class VI', 'Class VII', 'Class VIII', 'Class IX', 'Class X',
    'Class XI', 'Class XII'
];

const STREAM_OPTIONS = ['Science (PCM / PCB)', 'Commerce', 'Arts / Humanities'];

const NON_ACADEMIC_PROGRAMS = [
    'Computer',
    'Robotics',
    'Abacus',
    'Vedic Maths',
    'Karate',
    'Music',
    'Physical Training',
    'Soft Skill'
];

const BATCH_OPTIONS = [
    'Morning (7:30 AM – 10:30 AM)',
    'After School (2:00 PM – 4:30 PM)',
    'Weekend Batch'
];

const VOC_PROGRAMS = [
    'Information Technology (IT)',
    'Tailoring & Fashion Design',
    'Electrician & Electronics',
    'Beautician & Wellness',
    'Agriculture & Horticulture',
    'Accounting & Tally',
    'Graphic Design',
    'Spoken English'
];

const COCURRICULAR_OPTIONS = [
    'None',
    'Computer & Robotics',
    'Abacus & Vedic Maths',
    'Karate',
    'Music',
    'Physical Training',
    'Soft Skill'
];

const DOCUMENT_CHECKLIST = [
    'Birth Certificate (Photocopy)',
    'Passport-Size Photographs (2)',
    'Previous Report Card / Transfer Certificate',
    'Parent / Guardian Aadhaar or ID Proof'
];

const INITIAL_APPLICATION = {
    studentName: '',
    dob: '',
    gender: '',
    grade: '',
    stream: '',
    previousSchool: '',
    cocurricular: 'None',
    nonAcademicProgram: '',
    vocProgram: '',
    preferredBatch: 'After School (2:00 PM – 4:30 PM)',
    parentName: '',
    relationship: 'Father',
    phone: '',
    email: '',
    address: '',
    transport: 'No',
    documentsReady: ['Birth Certificate (Photocopy)', 'Parent / Guardian Aadhaar or ID Proof'],
    declarationAccepted: false
};

const INITIAL_ENQUIRY = {
    parentName: '',
    phone: '',
    grade: '',
    message: ''
};

function loadSavedApplications() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function persistApplications(records) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
        // Ignore storage quota errors in restricted environments
    }
}

function normalizePhone(value) {
    return value.replace(/\D/g, '').slice(-10);
}

function generateApplicationId() {
    const suffix = Math.floor(1000 + Math.random() * 9000);
    return `DPSK-2026-${suffix}`;
}

function validateApplicationStep(step, data, category = 'academic') {
    const errors = {};
    if (step === 1) {
        if (data.studentName.trim().length < 2) {
            errors.studentName = 'Please enter the student’s full name.';
        }
        if (!data.dob) {
            errors.dob = 'Please select the date of birth.';
        }
        if (!data.gender) {
            errors.gender = 'Please select gender.';
        }
        if (category === 'academic') {
            if (!data.grade) {
                errors.grade = 'Please select the grade applying for.';
            }
            if ((data.grade === 'Class XI' || data.grade === 'Class XII') && !data.stream) {
                errors.stream = 'Please select a stream for Senior Secondary.';
            }
        } else if (category === 'non-academic') {
            if (!data.nonAcademicProgram) {
                errors.nonAcademicProgram = 'Please select a non-academic program.';
            }
        } else if (category === 'voc' && !data.vocProgram) {
            errors.vocProgram = 'Please select a vocational (VOC) course.';
        }
    } else if (step === 2) {
        if (data.parentName.trim().length < 2) {
            errors.parentName = 'Please enter parent or guardian name.';
        }
        if (normalizePhone(data.phone).length !== 10) {
            errors.phone = 'Enter a valid 10-digit mobile number.';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
            errors.email = 'Enter a valid email address.';
        }
        if (data.address.trim().length < 5) {
            errors.address = 'Please enter your residential address.';
        }
    } else if (step === 3) {
        if (!data.declarationAccepted) {
            errors.declarationAccepted = 'Please confirm the declaration before submitting.';
        }
    }
    return errors;
}

const Admission = ({
    activeTab: controlledTab,
    setActiveTab: setControlledTab,
    admissionCategory: controlledCategory,
    setAdmissionCategory: setControlledCategory,
    selectedGrade: controlledGrade,
    setSelectedGrade: setControlledGrade,
    selectedNonAcademic: controlledNonAcademic,
    setSelectedNonAcademic: setControlledNonAcademic,
    selectedVoc: controlledVoc,
    setSelectedVoc: setControlledVoc,
    formStep: controlledStep,
    setFormStep: setControlledStep,
    submittedApp: controlledSubmittedApp,
    setSubmittedApp: setControlledSubmittedApp,
    onClose
}) => {
    const [internalTab, setInternalTab] = useState('online');
    const activeTab = controlledTab ?? internalTab;
    const setActiveTab = setControlledTab ?? setInternalTab;

    const [internalCategory, setInternalCategory] = useState('academic');
    const admissionCategory = controlledCategory ?? internalCategory;
    const setAdmissionCategory = setControlledCategory ?? setInternalCategory;

    const [internalGrade, setInternalGrade] = useState('');
    const activeGrade = controlledGrade ?? internalGrade;
    const setActiveGrade = setControlledGrade ?? setInternalGrade;

    const [internalNonAcademic, setInternalNonAcademic] = useState('');
    const activeNonAcademic = controlledNonAcademic ?? internalNonAcademic;
    const setActiveNonAcademic = setControlledNonAcademic ?? setInternalNonAcademic;

    const [internalVoc, setInternalVoc] = useState('');
    const activeVoc = controlledVoc ?? internalVoc;
    const setActiveVoc = setControlledVoc ?? setInternalVoc;

    // Online Admission form state
    const [internalStep, setInternalStep] = useState(1);
    const formStep = controlledStep ?? internalStep;
    const setFormStep = setControlledStep ?? setInternalStep;

    const [formData, setFormData] = useState(INITIAL_APPLICATION);
    const [formErrors, setFormErrors] = useState({});
    const [savedApplications, setSavedApplications] = useState(() => loadSavedApplications());
    const [internalSubmittedApp, setInternalSubmittedApp] = useState(null);
    const submittedApp = controlledSubmittedApp !== undefined ? controlledSubmittedApp : internalSubmittedApp;
    const setSubmittedApp = setControlledSubmittedApp ?? setInternalSubmittedApp;
    const [copiedId, setCopiedId] = useState(false);

    // Quick Enquiry state
    const [enquiryData, setEnquiryData] = useState(INITIAL_ENQUIRY);
    const [enquiryErrors, setEnquiryErrors] = useState({});
    const [enquirySubmitted, setEnquirySubmitted] = useState(null);

    // Status Tracker state
    const [lookupQuery, setLookupQuery] = useState('');
    const [lookupResult, setLookupResult] = useState(null);
    const [lookupSearched, setLookupSearched] = useState(false);

    const effectiveFormData = {
        ...formData,
        grade: activeGrade,
        nonAcademicProgram: activeNonAcademic,
        vocProgram: activeVoc
    };

    const isAcademic = admissionCategory === 'academic';
    const isNonAcademic = admissionCategory === 'non-academic';
    const isVoc = admissionCategory === 'voc';
    const isSeniorSecondary = isAcademic && (activeGrade === 'Class XI' || activeGrade === 'Class XII');

    const handleCategorySelect = (category) => {
        setAdmissionCategory(category);
        setFormErrors({});
        setSubmittedApp(null);
        setFormStep(1);
    };

    const updateField = (field, value) => {
        if (field === 'grade') {
            setActiveGrade(value);
            if (value !== 'Class XI' && value !== 'Class XII') {
                setFormData((prev) => ({ ...prev, stream: '' }));
            }
        } else if (field === 'nonAcademicProgram') {
            setActiveNonAcademic(value);
        } else if (field === 'vocProgram') {
            setActiveVoc(value);
        } else {
            setFormData((prev) => ({
                ...prev,
                [field]: value
            }));
        }
        if (formErrors[field]) {
            setFormErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    };

    const toggleDocument = (docLabel) => {
        setFormData((prev) => {
            const exists = prev.documentsReady.includes(docLabel);
            return {
                ...prev,
                documentsReady: exists
                    ? prev.documentsReady.filter((item) => item !== docLabel)
                    : [...prev.documentsReady, docLabel]
            };
        });
    };

    const handleNextStep = () => {
        const errors = validateApplicationStep(formStep, effectiveFormData, admissionCategory);
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }
        setFormErrors({});
        setFormStep((prev) => Math.min(prev + 1, 3));
    };

    const handleApplicationSubmit = (e) => {
        e.preventDefault();
        const errors = validateApplicationStep(3, effectiveFormData, admissionCategory);
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }
        const appliedProgram = isAcademic
            ? `${effectiveFormData.grade}${effectiveFormData.stream ? ` (${effectiveFormData.stream})` : ''}`
            : isVoc
                ? `${effectiveFormData.vocProgram} (${effectiveFormData.preferredBatch})`
                : `${effectiveFormData.nonAcademicProgram} (${effectiveFormData.preferredBatch})`;

        const record = {
            ...effectiveFormData,
            category: admissionCategory,
            categoryLabel: isAcademic ? 'Academic' : isVoc ? 'VOC (Vocational)' : 'Non-Academic',
            appliedProgram,
            id: generateApplicationId(),
            phoneNormalized: normalizePhone(effectiveFormData.phone),
            status: 'Application Received',
            submittedAt: new Date().toLocaleString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })
        };
        const updated = [record, ...savedApplications];
        setSavedApplications(updated);
        persistApplications(updated);
        setSubmittedApp(record);
        setCopiedId(false);
        setFormErrors({});
    };

    const handleResetApplication = () => {
        setFormData(INITIAL_APPLICATION);
        setActiveGrade('');
        setActiveNonAcademic('');
        setActiveVoc('');
        setFormStep(1);
        setSubmittedApp(null);
        setFormErrors({});
    };

    const handleCopyId = async (id) => {
        try {
            await navigator.clipboard.writeText(id);
            setCopiedId(true);
            setTimeout(() => setCopiedId(false), 2000);
        } catch {
            setCopiedId(false);
        }
    };

    const handleEnquirySubmit = (e) => {
        e.preventDefault();
        const errors = {};
        if (enquiryData.parentName.trim().length < 2) {
            errors.parentName = 'Please enter parent name.';
        }
        if (normalizePhone(enquiryData.phone).length !== 10) {
            errors.phone = 'Enter a valid 10-digit mobile number.';
        }
        if (!enquiryData.grade) {
            errors.grade = 'Please select a grade.';
        }
        if (Object.keys(errors).length > 0) {
            setEnquiryErrors(errors);
            return;
        }
        setEnquiryErrors({});
        setEnquirySubmitted({ ...enquiryData });
        setEnquiryData(INITIAL_ENQUIRY);
    };

    const runLookup = (queryValue) => {
        const trimmed = queryValue.trim().toLowerCase();
        const digits = normalizePhone(queryValue);
        const match = savedApplications.find((app) => {
            const idMatch = app.id.toLowerCase() === trimmed;
            const phoneMatch = digits.length === 10 && app.phoneNormalized === digits;
            return idMatch || phoneMatch;
        });
        setLookupResult(match || null);
        setLookupSearched(true);
    };

    const handleLookupSubmit = (e) => {
        e.preventDefault();
        runLookup(lookupQuery);
    };

    const jumpToStatusWithId = (id) => {
        setActiveTab('status');
        setLookupQuery(id);
        runLookup(id);
    };

    return (
        <div
            id="admission"
            className="admission-modal-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admission-modal-title"
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    onClose?.();
                }
            }}
        >
            <div className="admission-modal-dialog">
                <div className="admission-modal-topbar">
                    <div className="admission-modal-heading">
                        <span className="badge" style={{ display: 'inline-block', marginBottom: '0.35rem' }}>
                            Admissions Open 2026–27
                        </span>
                        <h2 id="admission-modal-title" className="admission-modal-title">
                            Admission &amp; Online Portal
                        </h2>
                    </div>
                    <button
                        type="button"
                        className="admission-modal-close"
                        aria-label="Close admission form"
                        onClick={() => onClose?.()}
                    >
                        ✕
                    </button>
                </div>

                <div className="admission-grid">
                    {/* Left Column: Steps & Document Info */}
                    <div className="admission-sidebar-col">
                        <h3 className="admission-subheading">Steps to Apply</h3>
                        <div className="admission-steps-list">
                            {STEPS.map((step) => (
                                <div key={step.number} className="admission-step-card">
                                    <div className="admission-step-badge">{step.number}</div>
                                    <div>
                                        <h4 className="admission-step-title">{step.title}</h4>
                                        <p className="admission-step-desc">{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="admission-info-card">
                            <div className="admission-info-header">
                                <span>📄</span>
                                <h4>Documents for Verification</h4>
                            </div>
                            <ul className="admission-checklist-preview">
                                {DOCUMENT_CHECKLIST.map((doc) => (
                                    <li key={doc}>✓ {doc}</li>
                                ))}
                            </ul>
                            <p className="admission-info-note">
                                Zero online registration fee. Original documents are verified during campus interaction.
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Interactive Online Admission / Enquiry / Tracker */}
                    <div className="admission-portal-card glass-panel">
                        {/* Mode Switcher */}
                        <div className="admission-tabs" role="tablist" aria-label="Admission options">
                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeTab === 'online'}
                                className={`admission-tab ${activeTab === 'online' ? 'active' : ''}`}
                                onClick={() => setActiveTab('online')}
                            >
                                🎓 Online Admission
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeTab === 'enquiry'}
                                className={`admission-tab ${activeTab === 'enquiry' ? 'active' : ''}`}
                                onClick={() => setActiveTab('enquiry')}
                            >
                                📞 Quick Enquiry
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeTab === 'status'}
                                className={`admission-tab ${activeTab === 'status' ? 'active' : ''}`}
                                onClick={() => setActiveTab('status')}
                            >
                                🔍 Track Status
                            </button>
                        </div>

                        {/* TAB 1: ONLINE ADMISSION APPLICATION */}
                        {activeTab === 'online' && (
                            submittedApp ? (
                                <div className="admission-receipt">
                                    <div className="receipt-icon">✅</div>
                                    <span className="receipt-pill">Online Application Submitted</span>
                                    <h3>Thank You, {submittedApp.parentName}!</h3>
                                    <p className="receipt-subtitle">
                                        {submittedApp.categoryLabel || 'Academic'} application for <strong>{submittedApp.studentName}</strong> ({submittedApp.appliedProgram || submittedApp.grade}) has been recorded for Session 2026–27.
                                    </p>

                                    <div className="receipt-id-box">
                                        <div>
                                            <span className="receipt-id-label">Application Reference ID</span>
                                            <strong className="receipt-id-value">{submittedApp.id}</strong>
                                        </div>
                                        <button
                                            type="button"
                                            className="btn-inline-action"
                                            onClick={() => handleCopyId(submittedApp.id)}
                                        >
                                            {copiedId ? 'Copied!' : 'Copy ID'}
                                        </button>
                                    </div>

                                    <div className="receipt-summary-grid">
                                        <div><span>Student</span><strong>{submittedApp.studentName}</strong></div>
                                        <div><span>{submittedApp.categoryLabel || 'Academic'}</span><strong>{submittedApp.appliedProgram || submittedApp.grade}</strong></div>
                                        <div><span>Parent Contact</span><strong>{submittedApp.phone}</strong></div>
                                        <div><span>Submitted On</span><strong>{submittedApp.submittedAt}</strong></div>
                                    </div>

                                    <div className="receipt-actions">
                                        <button type="button" className="btn btn-primary" onClick={() => jumpToStatusWithId(submittedApp.id)}>
                                            Track Application
                                        </button>
                                        <button type="button" className="btn btn-outline-light" onClick={() => window.print()}>
                                            Print Receipt
                                        </button>
                                        <button type="button" className="btn btn-outline-light" onClick={handleResetApplication}>
                                            New Application
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleApplicationSubmit} noValidate className="admission-form">
                                    <div className="admission-portal-title-row">
                                        <div>
                                            <h3>
                                                {isAcademic
                                                    ? 'Academic Admission Form'
                                                    : isVoc
                                                        ? 'VOC (Vocational) Admission Form'
                                                        : 'Non-Academic Admission Form'}
                                            </h3>
                                            <p>
                                                {isAcademic
                                                    ? 'Session 2026–27 • LKG to Class XII'
                                                    : isVoc
                                                        ? 'Session 2026–27 • IT, Tailoring, Electrician, Tally & Trades'
                                                        : 'Session 2026–27 • Robotics, Computer, Karate, Music & Skills'}
                                            </p>
                                        </div>
                                        <span className="step-counter-pill">Step {formStep} of 3</span>
                                    </div>

                                    {/* Academic / Non-Academic / VOC Category Toggle */}
                                    <div className="admission-category-switch" role="group" aria-label="Admission category">
                                        <button
                                            type="button"
                                            className={`category-pill ${isAcademic ? 'active' : ''}`}
                                            onClick={() => handleCategorySelect('academic')}
                                        >
                                            <span>📘 Academic</span>
                                            <small>LKG – Class XII</small>
                                        </button>
                                        <button
                                            type="button"
                                            className={`category-pill ${isNonAcademic ? 'active' : ''}`}
                                            onClick={() => handleCategorySelect('non-academic')}
                                        >
                                            <span>🎨 Non-Academic</span>
                                            <small>Skill &amp; Co-Curricular</small>
                                        </button>
                                        <button
                                            type="button"
                                            disabled
                                            className="category-pill category-pill-disabled"
                                            title="VOC Admissions Coming Soon"
                                        >
                                            <span>🛠️ VOC</span>
                                            <small>Coming Soon</small>
                                        </button>
                                    </div>

                                    {/* Step Progress Indicator */}
                                    <div className="admission-stepper" aria-label="Application progress">
                                        {[
                                            { num: 1, label: 'Student' },
                                            { num: 2, label: 'Parent & Contact' },
                                            { num: 3, label: 'Review & Submit' }
                                        ].map((item) => (
                                            <div
                                                key={item.num}
                                                className={`stepper-item ${formStep === item.num ? 'current' : ''} ${formStep > item.num ? 'completed' : ''}`}
                                            >
                                                <span className="stepper-dot">{formStep > item.num ? '✓' : item.num}</span>
                                                <span className="stepper-label">{item.label}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* STEP 1: STUDENT DETAILS */}
                                    {formStep === 1 && (
                                        <div className="admission-fields-grid">
                                            <div className="admission-field full-span">
                                                <label htmlFor="adm-student-name">Student Full Name *</label>
                                                <input
                                                    id="adm-student-name"
                                                    type="text"
                                                    className="admission-input"
                                                    placeholder="e.g., Aarav Sharma"
                                                    value={formData.studentName}
                                                    onChange={(e) => updateField('studentName', e.target.value)}
                                                />
                                                {formErrors.studentName && <span className="field-error" role="alert">{formErrors.studentName}</span>}
                                            </div>

                                            <div className="admission-field">
                                                <label htmlFor="adm-dob">Date of Birth *</label>
                                                <input
                                                    id="adm-dob"
                                                    type="date"
                                                    className="admission-input"
                                                    value={formData.dob}
                                                    onChange={(e) => updateField('dob', e.target.value)}
                                                />
                                                {formErrors.dob && <span className="field-error" role="alert">{formErrors.dob}</span>}
                                            </div>

                                            <div className="admission-field">
                                                <label htmlFor="adm-gender">Gender *</label>
                                                <select
                                                    id="adm-gender"
                                                    className="admission-input"
                                                    value={formData.gender}
                                                    onChange={(e) => updateField('gender', e.target.value)}
                                                >
                                                    <option value="">Select Gender</option>
                                                    <option value="Male">Male</option>
                                                    <option value="Female">Female</option>
                                                    <option value="Other">Other</option>
                                                </select>
                                                {formErrors.gender && <span className="field-error" role="alert">{formErrors.gender}</span>}
                                            </div>

                                            {isAcademic ? (
                                                <>
                                                    <div className={`admission-field ${isSeniorSecondary ? '' : 'full-span'}`}>
                                                        <label htmlFor="adm-grade">Grade Applying For *</label>
                                                        <select
                                                            id="adm-grade"
                                                            className="admission-input"
                                                            value={activeGrade}
                                                            onChange={(e) => updateField('grade', e.target.value)}
                                                        >
                                                            <option value="">Select Class / Grade</option>
                                                            {GRADE_OPTIONS.map((g) => (
                                                                <option key={g} value={g}>{g}</option>
                                                            ))}
                                                        </select>
                                                        {formErrors.grade && <span className="field-error" role="alert">{formErrors.grade}</span>}
                                                    </div>

                                                    {isSeniorSecondary && (
                                                        <div className="admission-field">
                                                            <label htmlFor="adm-stream">Preferred Stream *</label>
                                                            <select
                                                                id="adm-stream"
                                                                className="admission-input"
                                                                value={formData.stream}
                                                                onChange={(e) => updateField('stream', e.target.value)}
                                                            >
                                                                <option value="">Select Stream</option>
                                                                {STREAM_OPTIONS.map((s) => (
                                                                    <option key={s} value={s}>{s}</option>
                                                                ))}
                                                            </select>
                                                            {formErrors.stream && <span className="field-error" role="alert">{formErrors.stream}</span>}
                                                        </div>
                                                    )}

                                                    <div className="admission-field">
                                                        <label htmlFor="adm-prev-school">Previous School (if any)</label>
                                                        <input
                                                            id="adm-prev-school"
                                                            type="text"
                                                            className="admission-input"
                                                            placeholder="School name"
                                                            value={formData.previousSchool}
                                                            onChange={(e) => updateField('previousSchool', e.target.value)}
                                                        />
                                                    </div>

                                                    <div className="admission-field">
                                                        <label htmlFor="adm-cocurricular">Co-Curricular Interest</label>
                                                        <select
                                                            id="adm-cocurricular"
                                                            className="admission-input"
                                                            value={formData.cocurricular}
                                                            onChange={(e) => updateField('cocurricular', e.target.value)}
                                                        >
                                                            {COCURRICULAR_OPTIONS.map((opt) => (
                                                                <option key={opt} value={opt}>{opt}</option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                </>
                                            ) : (
                                                <>
                                                    <div className="admission-field full-span">
                                                        <label htmlFor={isVoc ? 'adm-voc-program' : 'adm-nonacad-program'}>
                                                            {isVoc ? 'VOC (Vocational) Course *' : 'Non-Academic Program *'}
                                                        </label>
                                                        {isVoc ? (
                                                            <>
                                                                <select
                                                                    id="adm-voc-program"
                                                                    className="admission-input"
                                                                    value={activeVoc}
                                                                    onChange={(e) => updateField('vocProgram', e.target.value)}
                                                                >
                                                                    <option value="">Select Vocational Course</option>
                                                                    {VOC_PROGRAMS.map((prog) => (
                                                                        <option key={prog} value={prog}>{prog}</option>
                                                                    ))}
                                                                </select>
                                                                {formErrors.vocProgram && (
                                                                    <span className="field-error" role="alert">{formErrors.vocProgram}</span>
                                                                )}
                                                            </>
                                                        ) : (
                                                            <>
                                                                <select
                                                                    id="adm-nonacad-program"
                                                                    className="admission-input"
                                                                    value={activeNonAcademic}
                                                                    onChange={(e) => updateField('nonAcademicProgram', e.target.value)}
                                                                >
                                                                    <option value="">Select Program</option>
                                                                    {NON_ACADEMIC_PROGRAMS.map((prog) => (
                                                                        <option key={prog} value={prog}>{prog}</option>
                                                                    ))}
                                                                </select>
                                                                {formErrors.nonAcademicProgram && (
                                                                    <span className="field-error" role="alert">{formErrors.nonAcademicProgram}</span>
                                                                )}
                                                            </>
                                                        )}
                                                    </div>

                                                    <div className="admission-field">
                                                        <label htmlFor="adm-batch">Preferred Batch</label>
                                                        <select
                                                            id="adm-batch"
                                                            className="admission-input"
                                                            value={formData.preferredBatch}
                                                            onChange={(e) => updateField('preferredBatch', e.target.value)}
                                                        >
                                                            {BATCH_OPTIONS.map((batch) => (
                                                                <option key={batch} value={batch}>{batch}</option>
                                                            ))}
                                                        </select>
                                                    </div>

                                                    <div className="admission-field">
                                                        <label htmlFor="adm-prev-school">Current School / Class (if any)</label>
                                                        <input
                                                            id="adm-prev-school"
                                                            type="text"
                                                            className="admission-input"
                                                            placeholder="e.g., DPS Kayakuchi / Class V"
                                                            value={formData.previousSchool}
                                                            onChange={(e) => updateField('previousSchool', e.target.value)}
                                                        />
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    )}

                                    {/* STEP 2: PARENT / GUARDIAN DETAILS */}
                                    {formStep === 2 && (
                                        <div className="admission-fields-grid">
                                            <div className="admission-field">
                                                <label htmlFor="adm-parent-name">Parent / Guardian Name *</label>
                                                <input
                                                    id="adm-parent-name"
                                                    type="text"
                                                    className="admission-input"
                                                    placeholder="Full name"
                                                    value={formData.parentName}
                                                    onChange={(e) => updateField('parentName', e.target.value)}
                                                />
                                                {formErrors.parentName && <span className="field-error" role="alert">{formErrors.parentName}</span>}
                                            </div>

                                            <div className="admission-field">
                                                <label htmlFor="adm-relation">Relationship</label>
                                                <select
                                                    id="adm-relation"
                                                    className="admission-input"
                                                    value={formData.relationship}
                                                    onChange={(e) => updateField('relationship', e.target.value)}
                                                >
                                                    <option value="Father">Father</option>
                                                    <option value="Mother">Mother</option>
                                                    <option value="Legal Guardian">Legal Guardian</option>
                                                </select>
                                            </div>

                                            <div className="admission-field">
                                                <label htmlFor="adm-phone">Mobile Number *</label>
                                                <input
                                                    id="adm-phone"
                                                    type="tel"
                                                    className="admission-input"
                                                    placeholder="10-digit mobile number"
                                                    value={formData.phone}
                                                    onChange={(e) => updateField('phone', e.target.value)}
                                                />
                                                {formErrors.phone && <span className="field-error" role="alert">{formErrors.phone}</span>}
                                            </div>

                                            <div className="admission-field">
                                                <label htmlFor="adm-email">Email Address *</label>
                                                <input
                                                    id="adm-email"
                                                    type="email"
                                                    className="admission-input"
                                                    placeholder="parent@example.com"
                                                    value={formData.email}
                                                    onChange={(e) => updateField('email', e.target.value)}
                                                />
                                                {formErrors.email && <span className="field-error" role="alert">{formErrors.email}</span>}
                                            </div>

                                            <div className="admission-field full-span">
                                                <label htmlFor="adm-address">Residential Address *</label>
                                                <textarea
                                                    id="adm-address"
                                                    rows={2}
                                                    className="admission-input"
                                                    placeholder="Village / Town, Post Office, District, PIN"
                                                    value={formData.address}
                                                    onChange={(e) => updateField('address', e.target.value)}
                                                />
                                                {formErrors.address && <span className="field-error" role="alert">{formErrors.address}</span>}
                                            </div>

                                            <div className="admission-field full-span">
                                                <label htmlFor="adm-transport">School Bus / Transport Required?</label>
                                                <select
                                                    id="adm-transport"
                                                    className="admission-input"
                                                    value={formData.transport}
                                                    onChange={(e) => updateField('transport', e.target.value)}
                                                >
                                                    <option value="No">No — Own Arrangement</option>
                                                    <option value="Yes">Yes — School Bus Facility</option>
                                                </select>
                                            </div>
                                        </div>
                                    )}

                                    {/* STEP 3: DOCUMENTS & DECLARATION */}
                                    {formStep === 3 && (
                                        <div className="admission-review-step">
                                            <div className="admission-summary-box">
                                                <h4>Application Summary</h4>
                                                <div className="receipt-summary-grid">
                                                    <div><span>Student</span><strong>{formData.studentName}</strong></div>
                                                    <div><span>DOB / Gender</span><strong>{formData.dob} • {formData.gender}</strong></div>
                                                    <div><span>Category</span><strong>{isAcademic ? 'Academic' : isVoc ? 'VOC (Vocational)' : 'Non-Academic'}</strong></div>
                                                    {isAcademic ? (
                                                        <div><span>Applying For</span><strong>{activeGrade}{formData.stream ? ` (${formData.stream})` : ''}</strong></div>
                                                    ) : (
                                                        <div><span>Program &amp; Batch</span><strong>{isVoc ? activeVoc : activeNonAcademic} • {formData.preferredBatch}</strong></div>
                                                    )}
                                                    <div><span>{formData.relationship}</span><strong>{formData.parentName}</strong></div>
                                                    <div><span>Mobile</span><strong>{formData.phone}</strong></div>
                                                    <div><span>Email</span><strong>{formData.email}</strong></div>
                                                    <div><span>Transport</span><strong>{formData.transport}</strong></div>
                                                </div>
                                            </div>

                                            <div className="admission-docs-select">
                                                <span className="docs-select-label">Documents Ready for Campus Verification:</span>
                                                <div className="docs-checkbox-grid">
                                                    {DOCUMENT_CHECKLIST.map((doc) => (
                                                        <label key={doc} className="admission-checkbox-row">
                                                            <input
                                                                type="checkbox"
                                                                checked={formData.documentsReady.includes(doc)}
                                                                onChange={() => toggleDocument(doc)}
                                                            />
                                                            <span>{doc}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                            </div>

                                            <label className="admission-checkbox-row declaration-row">
                                                <input
                                                    type="checkbox"
                                                    checked={formData.declarationAccepted}
                                                    onChange={(e) => updateField('declarationAccepted', e.target.checked)}
                                                />
                                                <span>
                                                    I declare that the details provided above are true and accurate, and I agree to produce original documents during admission verification.
                                                </span>
                                            </label>
                                            {formErrors.declarationAccepted && (
                                                <span className="field-error" role="alert">{formErrors.declarationAccepted}</span>
                                            )}
                                        </div>
                                    )}

                                    {/* Navigation Buttons */}
                                    <div className="admission-form-actions">
                                        {formStep > 1 ? (
                                            <button
                                                type="button"
                                                className="btn btn-outline-light"
                                                onClick={() => {
                                                    setFormErrors({});
                                                    setFormStep((prev) => prev - 1);
                                                }}
                                            >
                                                ← Back
                                            </button>
                                        ) : (
                                            <span />
                                        )}

                                        {formStep < 3 ? (
                                            <button type="button" className="btn btn-primary" onClick={handleNextStep}>
                                                Continue →
                                            </button>
                                        ) : (
                                            <button type="submit" className="btn btn-primary">
                                                Submit Online Application
                                            </button>
                                        )}
                                    </div>
                                </form>
                            )
                        )}

                        {/* TAB 2: QUICK ENQUIRY */}
                        {activeTab === 'enquiry' && (
                            enquirySubmitted ? (
                                <div className="admission-receipt">
                                    <div className="receipt-icon">📞</div>
                                    <span className="receipt-pill">Enquiry Received</span>
                                    <h3>Thank You, {enquirySubmitted.parentName}!</h3>
                                    <p className="receipt-subtitle">
                                        Our admission counselor will reach out to <strong>{enquirySubmitted.phone}</strong> regarding <strong>{enquirySubmitted.grade}</strong> admissions shortly.
                                    </p>
                                    <div className="receipt-actions">
                                        <button type="button" className="btn btn-primary" onClick={() => setActiveTab('online')}>
                                            Proceed to Online Admission
                                        </button>
                                        <button type="button" className="btn btn-outline-light" onClick={() => setEnquirySubmitted(null)}>
                                            Send Another Enquiry
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleEnquirySubmit} noValidate className="admission-form">
                                    <div className="admission-portal-title-row">
                                        <div>
                                            <h3>Quick Enquiry</h3>
                                            <p>Have questions? Leave your details for a callback from our admission desk.</p>
                                        </div>
                                    </div>

                                    <div className="admission-fields-grid">
                                        <div className="admission-field full-span">
                                            <label htmlFor="enq-parent">Parent&apos;s Name *</label>
                                            <input
                                                id="enq-parent"
                                                type="text"
                                                className="admission-input"
                                                placeholder="Enter your name"
                                                value={enquiryData.parentName}
                                                onChange={(e) => {
                                                    setEnquiryData((prev) => ({ ...prev, parentName: e.target.value }));
                                                    setEnquiryErrors((prev) => ({ ...prev, parentName: undefined }));
                                                }}
                                            />
                                            {enquiryErrors.parentName && <span className="field-error" role="alert">{enquiryErrors.parentName}</span>}
                                        </div>

                                        <div className="admission-field">
                                            <label htmlFor="enq-phone">Phone Number *</label>
                                            <input
                                                id="enq-phone"
                                                type="tel"
                                                className="admission-input"
                                                placeholder="10-digit mobile number"
                                                value={enquiryData.phone}
                                                onChange={(e) => {
                                                    setEnquiryData((prev) => ({ ...prev, phone: e.target.value }));
                                                    setEnquiryErrors((prev) => ({ ...prev, phone: undefined }));
                                                }}
                                            />
                                            {enquiryErrors.phone && <span className="field-error" role="alert">{enquiryErrors.phone}</span>}
                                        </div>

                                        <div className="admission-field">
                                            <label htmlFor="enq-grade">Grade Applying For *</label>
                                            <select
                                                id="enq-grade"
                                                className="admission-input"
                                                value={enquiryData.grade}
                                                onChange={(e) => {
                                                    setEnquiryData((prev) => ({ ...prev, grade: e.target.value }));
                                                    setEnquiryErrors((prev) => ({ ...prev, grade: undefined }));
                                                }}
                                            >
                                                <option value="">Select Grade</option>
                                                <option value="LKG / UKG">LKG / UKG</option>
                                                <option value="Primary (Class 1-5)">Primary (Class 1-5)</option>
                                                <option value="Middle (Class 6-8)">Middle (Class 6-8)</option>
                                                <option value="High (Class 9-10)">High (Class 9-10)</option>
                                                <option value="Senior Secondary (Class 11-12)">Senior Secondary (Class 11-12)</option>
                                            </select>
                                            {enquiryErrors.grade && <span className="field-error" role="alert">{enquiryErrors.grade}</span>}
                                        </div>

                                        <div className="admission-field full-span">
                                            <label htmlFor="enq-msg">Questions / Notes (Optional)</label>
                                            <textarea
                                                id="enq-msg"
                                                rows={2}
                                                className="admission-input"
                                                placeholder="Fee structure, bus route, hostel/timings..."
                                                value={enquiryData.message}
                                                onChange={(e) => setEnquiryData((prev) => ({ ...prev, message: e.target.value }))}
                                            />
                                        </div>
                                    </div>

                                    <div className="admission-form-actions" style={{ justifyContent: 'flex-end' }}>
                                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                                            Submit Enquiry
                                        </button>
                                    </div>
                                </form>
                            )
                        )}

                        {/* TAB 3: TRACK APPLICATION STATUS */}
                        {activeTab === 'status' && (
                            <div className="admission-form">
                                <div className="admission-portal-title-row">
                                    <div>
                                        <h3>Track Application Status</h3>
                                        <p>Enter your Reference ID (e.g., DPSK-2026-1234) or registered 10-digit mobile number.</p>
                                    </div>
                                </div>

                                <form onSubmit={handleLookupSubmit} className="tracker-search-row">
                                    <input
                                        type="text"
                                        className="admission-input"
                                        placeholder="Application ID or Mobile Number"
                                        aria-label="Application ID or Mobile Number"
                                        value={lookupQuery}
                                        onChange={(e) => setLookupQuery(e.target.value)}
                                    />
                                    <button type="submit" className="btn btn-primary" style={{ flexShrink: 0 }}>
                                        Check Status
                                    </button>
                                </form>

                                {savedApplications.length > 0 && (
                                    <div className="recent-apps-pills">
                                        <span>Recent on this device:</span>
                                        {savedApplications.slice(0, 3).map((app) => (
                                            <button
                                                key={app.id}
                                                type="button"
                                                className="recent-app-chip"
                                                onClick={() => {
                                                    setLookupQuery(app.id);
                                                    runLookup(app.id);
                                                }}
                                            >
                                                {app.id} ({app.studentName})
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {lookupSearched && !lookupResult && (
                                    <div className="tracker-empty">
                                        <p>No application found matching &ldquo;{lookupQuery}&rdquo; on this browser.</p>
                                        <button type="button" className="btn btn-outline-light" onClick={() => setActiveTab('online')}>
                                            Start New Online Application
                                        </button>
                                    </div>
                                )}

                                {lookupResult && (
                                    <div className="tracker-result-card">
                                        <div className="tracker-result-header">
                                            <div>
                                                <span className="receipt-id-label">Reference ID</span>
                                                <h4>{lookupResult.id}</h4>
                                            </div>
                                            <span className="receipt-pill">{lookupResult.status}</span>
                                        </div>

                                        <div className="receipt-summary-grid">
                                            <div><span>Student</span><strong>{lookupResult.studentName}</strong></div>
                                            <div><span>{lookupResult.categoryLabel || 'Program'}</span><strong>{lookupResult.appliedProgram || lookupResult.grade}</strong></div>
                                            <div><span>Parent</span><strong>{lookupResult.parentName}</strong></div>
                                            <div><span>Submitted</span><strong>{lookupResult.submittedAt}</strong></div>
                                        </div>

                                        <div className="status-timeline">
                                            <div className="timeline-node active">
                                                <span className="timeline-dot">✓</span>
                                                <div>
                                                    <strong>Application Received</strong>
                                                    <small>Submitted online for Session 2026–27</small>
                                                </div>
                                            </div>
                                            <div className="timeline-node">
                                                <span className="timeline-dot">2</span>
                                                <div>
                                                    <strong>Counselor Review</strong>
                                                    <small>Pending campus call &amp; tour scheduling</small>
                                                </div>
                                            </div>
                                            <div className="timeline-node">
                                                <span className="timeline-dot">3</span>
                                                <div>
                                                    <strong>Interaction &amp; Verification</strong>
                                                    <small>Document check &amp; enrollment confirmation</small>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admission;
