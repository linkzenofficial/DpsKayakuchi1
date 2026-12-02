import { useState } from 'react';

const COURSE_TRACKS = [
    {
        id: 'academic',
        title: 'ACADEMIC',
        listId: 'academic-list',
        aos: 'fade-right',
        activeGradient: 'linear-gradient(135deg, var(--clr-primary-400), var(--clr-primary-500))',
        inactiveColor: 'var(--clr-primary-400)',
        applyColor: '#4f46e5',
        items: ['LKG', 'UKG', 'Class I', 'Class II', 'Class III', 'Class IV', 'Class V', 'Class VI', 'Class VII', 'Class VIII', 'Class IX', 'Class X', 'Class XI', 'Class XII']
    },
    {
        id: 'non-academic',
        title: 'NON - ACADEMIC',
        listId: 'nonacademic-list',
        aos: 'fade-up',
        activeGradient: 'linear-gradient(135deg, var(--clr-secondary-400), #db2777)',
        inactiveColor: 'var(--clr-secondary-400)',
        applyColor: '#e11d48',
        items: ['Computer', 'Robotics', 'Abacus', 'Vedic Maths', 'Karate', 'Music', 'Physical Training', 'Soft Skill']
    },
    {
        id: 'voc',
        title: 'VOC',
        listId: 'voc-list',
        aos: 'fade-left',
        activeGradient: 'linear-gradient(135deg, #10b981, #059669)',
        inactiveColor: '#059669',
        applyColor: '#059669',
        comingSoon: true,
        items: [
            'Information Technology (IT)',
            'Tailoring & Fashion Design',
            'Electrician & Electronics',
            'Beautician & Wellness',
            'Agriculture & Horticulture',
            'Accounting & Tally',
            'Graphic Design',
            'Spoken English'
        ]
    }
];

const Course = ({ onSelectCourse }) => {
    const [openTracks, setOpenTracks] = useState({
        academic: false,
        'non-academic': false,
        voc: false
    });

    const toggleTrack = (trackId) => {
        setOpenTracks((prev) => ({ ...prev, [trackId]: !prev[trackId] }));
    };

    return (
        <section id="course" className="section creative-section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '80px' }}>
            <div className="bg-blob-1" style={{ top: '30%', left: '-10%', width: '400px', height: '400px' }}></div>
            <div className="bg-blob-2" style={{ bottom: '20%', right: '-5%', width: '300px', height: '300px' }}></div>

            <div className="container text-center" style={{ position: 'relative', zIndex: 2 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
                    {COURSE_TRACKS.map((track) => {
                        const isOpen = openTracks[track.id];
                        return (
                            <div key={track.id} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div
                                    className="creative-card"
                                    data-aos={track.aos}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        minHeight: '200px',
                                        cursor: 'pointer',
                                        background: isOpen ? track.activeGradient : '#ffffff',
                                        color: isOpen ? 'white' : track.inactiveColor,
                                        transform: isOpen ? 'scale(1.02)' : 'scale(1)'
                                    }}
                                    onClick={() => toggleTrack(track.id)}
                                >
                                    <h2 className="section-title" style={{ margin: 0, color: 'inherit', pointerEvents: 'none', fontSize: '2rem' }}>
                                        {track.title}
                                    </h2>
                                </div>

                                {isOpen && (
                                    <div id={track.listId} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '1rem' }}>
                                        {track.items.map((item, idx) => (
                                            <button
                                                type="button"
                                                key={item}
                                                disabled={track.comingSoon}
                                                className="grade-box animate-slide-up"
                                                onClick={() => {
                                                    if (!track.comingSoon) {
                                                        onSelectCourse?.(track.id, item);
                                                    }
                                                }}
                                                style={{
                                                    padding: '1.1rem 1.25rem',
                                                    border: '1px solid var(--clr-neutral-300)',
                                                    borderRadius: '1rem',
                                                    background: '#ffffff',
                                                    fontWeight: '700',
                                                    color: 'var(--clr-neutral-900)',
                                                    cursor: track.comingSoon ? 'default' : 'pointer',
                                                    boxShadow: 'var(--shadow-sm)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                    width: '100%',
                                                    fontSize: '1rem',
                                                    fontFamily: 'var(--ff-heading)',
                                                    textAlign: 'left',
                                                    animationDelay: `${idx * 0.05}s`
                                                }}
                                            >
                                                <span>{item}</span>
                                                {track.comingSoon ? (
                                                    <span
                                                        style={{
                                                            fontSize: '0.78rem',
                                                            color: track.applyColor,
                                                            background: 'rgba(16, 185, 129, 0.1)',
                                                            border: '1px solid rgba(5, 150, 105, 0.25)',
                                                            padding: '0.25rem 0.65rem',
                                                            borderRadius: '50px',
                                                            flexShrink: 0,
                                                            marginLeft: '0.5rem'
                                                        }}
                                                    >
                                                        Coming Soon
                                                    </span>
                                                ) : (
                                                    <span style={{ fontSize: '0.85rem', color: track.applyColor, flexShrink: 0, marginLeft: '0.5rem' }}>Apply →</span>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Course;
