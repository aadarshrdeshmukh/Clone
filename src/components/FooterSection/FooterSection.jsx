
import React from 'react';
import './FooterSection.css';
import {
    ArrowRight,
    Instagram,
    Youtube,
    Linkedin,
    Facebook,
    Twitter,
    MessageSquare,
    Ghost
} from 'lucide-react';

const FooterSection = () => {
    return (
        <div className="stay-in-touch-section">
            <div className="stay-in-touch-container">
                <div className="stay-in-touch-box">
                    <div className="stay-in-touch-grid">
                        {/* Left: Socials */}
                        <div className="stay-left">
                            <h2 className="stay-title">Stay in touch</h2>
                            <p className="stay-desc">
                                Announcements can be found in our blog. Press contact:<br />
                                <a href="mailto:media@ledger.com" className="stay-email">media@ledger.com</a>
                            </p>
                            <div className="stay-socials">
                                <div className="social-pill"><Ghost size={16} /></div>
                                <div className="social-pill"><Facebook size={16} /></div>
                                <div className="social-pill"><Instagram size={16} /></div>
                                <div className="social-pill"><Twitter size={16} /></div>
                                <div className="social-pill"><Youtube size={16} /></div>
                                <div className="social-pill"><Linkedin size={16} /></div>
                                <div className="social-pill"><Ghost size={16} /></div>
                                <div className="social-pill"><MessageSquare size={16} /></div>
                            </div>
                        </div>

                        {/* Right: Newsletter */}
                        <div className="stay-right">
                            <h2 className="stay-title">Subscribe to our newsletter</h2>
                            <p className="stay-desc">New coins supported, blog updates and exclusive offers directly in your inbox</p>

                            <form className="stay-form" onSubmit={(e) => e.preventDefault()}>
                                <div className="stay-input-group">
                                    <input type="email" placeholder="Enter your email" className="stay-input" />
                                    <button type="submit" className="stay-submit-btn">
                                        Register to newsletter <ArrowRight size={16} />
                                    </button>
                                </div>
                            </form>

                            <div className="stay-privacy">
                                Your email address will only be used to send you our newsletter, as well as updates and offers. You can unsubscribe at any time using the link included in the newsletter.<br />
                                <a href="#" className="privacy-link">Learn more about how we manage your data and your rights.</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FooterSection;
