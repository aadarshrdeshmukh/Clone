
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HeroSection.css';
import { Shield, Sparkles, ArrowRight, Lock } from 'lucide-react';
import heroImage from '../../assets/1.png';

const HeroSection = () => {
    const navigate = useNavigate();

    const handleGetStarted = () => {
        navigate('/get-started');
    };

    return (
        <section className="hero">
            <div className="hero-container">
                <div className="hero-content">
                    <div className="hero-badge-wrapper">
                        <span className="badge-bracket">[</span>
                        <span className="hero-badge">LEDGER CRYPTO WALLETS</span>
                        <span className="badge-bracket">]</span>
                    </div>
                    <h1 className="hero-title">Transaction Check</h1>
                    <p className="hero-description">
                        Transaction Check adds an extra layer of protection by reviewing each
                        transaction before approval, helping you clearly understand what you're
                        confirming and reducing the risk of unauthorized or misleading actions.
                    </p>
                    <p className="hero-sub-description">
                        Enable Transaction Check to stay in control and sign with confidence.
                    </p>

                    <button className="hero-cta" onClick={handleGetStarted}>
                        Transaction Check <ArrowRight size={18} />
                    </button>

                    <div className="hero-features">
                        <div className="feature-item">
                            <Lock size={20} className="feature-icon" />
                            <div className="feature-text">
                                <span className="feature-label">Uncompromising</span>
                                <span className="feature-value">security</span>
                            </div>
                        </div>
                        <div className="feature-divider"></div>
                        <div className="feature-item">
                            <Sparkles size={20} className="feature-icon" />
                            <div className="feature-text">
                                <span className="feature-label">Ease</span>
                                <span className="feature-value">of use</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="visual-wrapper">
                        {/* Note: In a real app, you would use the actual product image here */}
                        <img
                            src={heroImage}
                            alt="Ledger Devices"
                            className="product-image"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
