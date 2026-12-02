import { useState, useEffect, useRef } from 'react';

const SchoolCrestLeft = () => (
    <svg viewBox="0 0 64 64" className="school-emblem-svg" aria-hidden="true">
        <defs>
            <linearGradient id="crestGradL" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4f46e5" />
                <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
            <linearGradient id="goldGradL" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
        </defs>
        <path d="M32 4 L56 12 V31 C56 46 45 55.5 32 60 C19 55.5 8 46 8 31 V12 Z" fill="#ffffff" stroke="url(#goldGradL)" strokeWidth="2.5" />
        <path d="M32 9 L51 15.5 V30.5 C51 42.5 42 50.5 32 54.5 C22 50.5 13 42.5 13 30.5 V15.5 Z" fill="url(#crestGradL)" opacity="0.12" />
        <path d="M32 14 C29.5 17.5 29.5 21 32 23.5 C34.5 21 34.5 17.5 32 14 Z" fill="url(#goldGradL)" />
        <rect x="30.5" y="23" width="3" height="6" rx="1" fill="url(#goldGradL)" />
        <path d="M19 32 C24 30 28.5 31 32 33.5 C35.5 31 40 30 45 32 V43 C40 41 35.5 42 32 44.5 C28.5 42 24 41 19 43 Z" fill="none" stroke="#1e293b" strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="32" y1="33.5" x2="32" y2="44.5" stroke="#1e293b" strokeWidth="2" />
    </svg>
);

const SchoolCrestRight = () => (
    <svg viewBox="0 0 64 64" className="school-emblem-svg" aria-hidden="true">
        <defs>
            <linearGradient id="crestGradR" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4f46e5" />
                <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
            <linearGradient id="goldGradR" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="27" fill="#ffffff" stroke="url(#goldGradR)" strokeWidth="2.4" />
        <circle cx="32" cy="32" r="22" fill="url(#crestGradR)" opacity="0.09" stroke="rgba(79,70,229,0.28)" strokeWidth="1" strokeDasharray="3 2" />
        <polygon points="32,14 48,22 32,29 16,22" fill="url(#crestGradR)" />
        <path d="M22 25.5 V34 C22 37.5 26.5 40 32 40 C37.5 40 42 37.5 42 34 V25.5" fill="none" stroke="#1e293b" strokeWidth="2.2" />
        <line x1="46" y1="23" x2="46" y2="33" stroke="url(#goldGradR)" strokeWidth="2" strokeLinecap="round" />
        <text x="32" y="50" textAnchor="middle" fill="#b45309" fontSize="7.5" fontWeight="800" fontFamily="Outfit, sans-serif" letterSpacing="1">EXCELLENCE</text>
    </svg>
);

const ACADEMIC_CLASSES = [
    'LKG', 'UKG',
    'Class I', 'Class II', 'Class III', 'Class IV', 'Class V',
    'Class VI', 'Class VII', 'Class VIII', 'Class IX', 'Class X',
    'Class XI', 'Class XII'
];

const NON_ACADEMIC_PROGRAMS = [
    'Computer', 'Robotics', 'Abacus', 'Vedic Maths',
    'Karate', 'Music', 'Physical Training', 'Soft Skill'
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

const Header = ({ activeSection, setActiveSection, onOpenOnlineAdmission }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [admissionDropdownOpen, setAdmissionDropdownOpen] = useState(false);
    const [expandedCategory, setExpandedCategory] = useState(null);
    const admissionDropdownRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        const handleOutsideClick = (e) => {
            if (admissionDropdownRef.current && !admissionDropdownRef.current.contains(e.target)) {
                setAdmissionDropdownOpen(false);
                setExpandedCategory(null);
            }
        };

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setAdmissionDropdownOpen(false);
                setExpandedCategory(null);
            }
        };

        window.addEventListener('scroll', handleScroll);
        document.addEventListener('mousedown', handleOutsideClick);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            document.removeEventListener('mousedown', handleOutsideClick);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    const navLinks = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About Us' },
        { id: 'facilities', label: 'Facilities' },
        { id: 'course', label: 'Our Courses' },
        { id: 'teachers', label: 'Our Teachers' },
        { id: 'admission', label: 'Admission Process' },
        { id: 'gallery', label: 'School Gallery' },
        { id: 'contact', label: 'Contact Us', isButton: true }
    ];

    const handleNavClick = (e, id) => {
        e.preventDefault();
        setActiveSection(id);
        setMobileMenuOpen(false);
        setAdmissionDropdownOpen(false);
        setExpandedCategory(null);
        const element = document.getElementById(id);
        if (element) {
            const y = element.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

    const handleAdmissionOptionClick = (category, item) => {
        setAdmissionDropdownOpen(false);
        setExpandedCategory(null);
        setMobileMenuOpen(false);
        onOpenOnlineAdmission?.(category, item);
    };

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`} id="header">
            {/* Top Header */}
            <div className="top-header">
                <div className="container top-header-container">
                    <div className="contact-info">
                        <span>📞 +91 9876543210</span>
                        <span>✉️ info@dpskayakuchi.com</span>
                    </div>
                    <div className="social-links-top" style={{ alignItems: 'center' }}>
                        <a
                            href="#online-admission"
                            className="top-admission-pill"
                            onClick={(e) => {
                                e.preventDefault();
                                setMobileMenuOpen(false);
                                onOpenOnlineAdmission?.();
                            }}
                        >
                            🎓 Online Admission 2026-27
                        </a>
                        <a href="#" aria-label="Facebook">FB</a>
                        <a href="#" aria-label="Twitter">TW</a>
                        <a href="#" aria-label="Instagram">IG</a>
                    </div>
                </div>
            </div>

            {/* School Name & Dual Logos Banner */}
            <div className="school-brand-bar">
                <div className="container school-brand-container">
                    <a
                        href="#home"
                        className="school-logo-side"
                        aria-label="DPS Kayakuchi Home"
                        onClick={(e) => handleNavClick(e, 'home')}
                    >
                        <SchoolCrestLeft />
                    </a>

                    <a
                        href="#home"
                        className="school-name-center"
                        onClick={(e) => handleNavClick(e, 'home')}
                    >
                        <span className="school-name-title">
                            <span>DPS</span> KAYAKUCHI
                        </span>
                        <span className="school-name-tagline">
                            Kayakuchi, Assam – 781352 • Excellence in Academic &amp; Co-Curricular Education
                        </span>
                    </a>

                    <a
                        href="#home"
                        className="school-logo-side"
                        aria-label="DPS Kayakuchi Emblem"
                        onClick={(e) => handleNavClick(e, 'home')}
                    >
                        <SchoolCrestRight />
                    </a>
                </div>
            </div>

            {/* Main Navigation Header */}
            <div className="container nav-container">
                <div className="logo">
                    <a href="#home" onClick={(e) => handleNavClick(e, 'home')}>
                        <span className="mobile-header-crest"><SchoolCrestLeft /></span>
                        <span className="logo-text"><span>DPS</span> Kayakuchi</span>
                        <span className="mobile-header-crest"><SchoolCrestRight /></span>
                    </a>
                </div>
                
                <button 
                    className="mobile-nav-toggle" 
                    aria-controls="primary-navigation" 
                    aria-expanded={mobileMenuOpen}
                    aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    <span className="hamburger"></span>
                </button>

                {mobileMenuOpen && (
                    <div
                        className="mobile-nav-backdrop"
                        onClick={() => setMobileMenuOpen(false)}
                        aria-hidden="true"
                    />
                )}

                <nav>
                    <ul 
                        id="primary-navigation" 
                        className="primary-navigation" 
                        data-visible={mobileMenuOpen}
                    >
                        {navLinks.map((link) => {
                            if (link.id === 'admission') {
                                return (
                                    <li
                                        key={link.id}
                                        ref={admissionDropdownRef}
                                        className="nav-dropdown-wrapper"
                                    >
                                        <button
                                            type="button"
                                            className={`nav-link nav-dropdown-trigger ${activeSection === 'admission' ? 'active' : ''}`}
                                            aria-expanded={admissionDropdownOpen}
                                            aria-haspopup="menu"
                                            onClick={() => {
                                                setAdmissionDropdownOpen((prev) => !prev);
                                                if (admissionDropdownOpen) {
                                                    setExpandedCategory(null);
                                                }
                                            }}
                                        >
                                            <span>{link.label}</span>
                                            <span className={`nav-caret ${admissionDropdownOpen ? 'open' : ''}`} aria-hidden="true">▾</span>
                                        </button>

                                        {admissionDropdownOpen && (
                                            <div className="nav-dropdown-menu" role="menu" aria-label="Admission options">
                                                {/* Academic Category */}
                                                <div className="nav-dropdown-group">
                                                    <button
                                                        type="button"
                                                        role="menuitem"
                                                        aria-expanded={expandedCategory === 'academic'}
                                                        className={`nav-dropdown-item ${expandedCategory === 'academic' ? 'expanded' : ''}`}
                                                        onClick={() => setExpandedCategory((prev) => prev === 'academic' ? null : 'academic')}
                                                    >
                                                        <span className="dropdown-item-icon">📘</span>
                                                        <div className="dropdown-item-text">
                                                            <strong>Academic</strong>
                                                            <small>LKG to Class XII</small>
                                                        </div>
                                                        <span className={`nav-caret ${expandedCategory === 'academic' ? 'open' : ''}`} aria-hidden="true">▸</span>
                                                    </button>

                                                    {expandedCategory === 'academic' && (
                                                        <div className="nav-sublist-grid" role="group" aria-label="Academic classes">
                                                            {ACADEMIC_CLASSES.map((cls) => (
                                                                <button
                                                                    key={cls}
                                                                    type="button"
                                                                    className="nav-sublist-btn"
                                                                    onClick={() => handleAdmissionOptionClick('academic', cls)}
                                                                >
                                                                    {cls}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Non-Academic Category */}
                                                <div className="nav-dropdown-group">
                                                    <button
                                                        type="button"
                                                        role="menuitem"
                                                        aria-expanded={expandedCategory === 'non-academic'}
                                                        className={`nav-dropdown-item ${expandedCategory === 'non-academic' ? 'expanded' : ''}`}
                                                        onClick={() => setExpandedCategory((prev) => prev === 'non-academic' ? null : 'non-academic')}
                                                    >
                                                        <span className="dropdown-item-icon">🎨</span>
                                                        <div className="dropdown-item-text">
                                                            <strong>Non-Academic</strong>
                                                            <small>Robotics, Karate, Music &amp; Skills</small>
                                                        </div>
                                                        <span className={`nav-caret ${expandedCategory === 'non-academic' ? 'open' : ''}`} aria-hidden="true">▸</span>
                                                    </button>

                                                    {expandedCategory === 'non-academic' && (
                                                        <div className="nav-sublist-grid" role="group" aria-label="Non-Academic programs">
                                                            {NON_ACADEMIC_PROGRAMS.map((prog) => (
                                                                <button
                                                                    key={prog}
                                                                    type="button"
                                                                    className="nav-sublist-btn"
                                                                    onClick={() => handleAdmissionOptionClick('non-academic', prog)}
                                                                >
                                                                    {prog}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>

                                                {/* VOC Category */}
                                                <div className="nav-dropdown-group">
                                                    <button
                                                        type="button"
                                                        role="menuitem"
                                                        aria-expanded={expandedCategory === 'voc'}
                                                        className={`nav-dropdown-item ${expandedCategory === 'voc' ? 'expanded' : ''}`}
                                                        onClick={() => setExpandedCategory((prev) => prev === 'voc' ? null : 'voc')}
                                                    >
                                                        <span className="dropdown-item-icon">🛠️</span>
                                                        <div className="dropdown-item-text">
                                                            <strong>VOC (Vocational)</strong>
                                                            <small>Coming Soon • Skill Trades</small>
                                                        </div>
                                                        <span className={`nav-caret ${expandedCategory === 'voc' ? 'open' : ''}`} aria-hidden="true">▸</span>
                                                    </button>

                                                    {expandedCategory === 'voc' && (
                                                        <div className="nav-sublist-grid" role="group" aria-label="Vocational programs">
                                                            {VOC_PROGRAMS.map((prog) => (
                                                                <span
                                                                    key={prog}
                                                                    className="nav-sublist-btn nav-sublist-disabled"
                                                                    aria-disabled="true"
                                                                >
                                                                    {prog} <small>(Soon)</small>
                                                                </span>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </li>
                                );
                            }

                            return (
                                <li key={link.id}>
                                    <a 
                                        href={`#${link.id}`} 
                                        className={`nav-link ${link.isButton ? 'btn-contact' : ''} ${activeSection === link.id && !link.isButton ? 'active' : ''}`}
                                        onClick={(e) => handleNavClick(e, link.id)}
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            );
                        })}
                        <li className="mobile-only-nav-item">
                            <a
                                href="#online-admission"
                                className="btn btn-primary"
                                style={{ width: '100%', padding: '0.7rem 1.4rem' }}
                                onClick={(e) => {
                                    e.preventDefault();
                                    setMobileMenuOpen(false);
                                    onOpenOnlineAdmission?.();
                                }}
                            >
                                🎓 Apply Online
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
