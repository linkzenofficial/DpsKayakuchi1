const Footer = ({ onOpenOnlineAdmission }) => {
    return (
        <footer id="contact" className="footer">
            <div className="container">
                <div className="footer-container">
                    {/* Brand Column */}
                    <div>
                        <a href="#home" className="footer-logo">
                            <span>DPS</span> Kayakuchi
                        </a>
                        <p style={{ color: 'var(--clr-neutral-800)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                            Providing quality education and fostering holistic development to shape the leaders of tomorrow.
                        </p>
                        <div className="social-links">
                            <a href="#" aria-label="Facebook">F</a>
                            <a href="#" aria-label="Twitter">T</a>
                            <a href="#" aria-label="Instagram">I</a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', padding: 0 }}>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#facilities">Facilities</a></li>
                            <li><a href="#course">Our Courses</a></li>
                            <li>
                                <a
                                    href="#online-admission"
                                    style={{ color: 'var(--clr-primary-400)', fontWeight: 600 }}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onOpenOnlineAdmission?.();
                                    }}
                                >
                                    Online Admission
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="footer-links">
                        <h4>Contact Info</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: 0 }}>
                            <li style={{ display: 'flex', gap: '10px' }}>
                                <span>📍</span> DPS Kayakuchi Campus, Assam
                            </li>
                            <li style={{ display: 'flex', gap: '10px' }}>
                                <span>📞</span> +91 9876543210
                            </li>
                            <li style={{ display: 'flex', gap: '10px' }}>
                                <span>✉️</span> info@dpskayakuchi.com
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="footer-newsletter">
                        <h4>Newsletter</h4>
                        <p style={{ color: 'var(--clr-neutral-800)', marginBottom: '1rem' }}>Subscribe to get latest updates and news from the school.</p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Your Email"
                            />
                            <button type="submit" style={{ fontWeight: 'bold' }}>
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} DPS Kayakuchi. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
