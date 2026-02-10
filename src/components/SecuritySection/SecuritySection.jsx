
import React from 'react';
import './SecuritySection.css';
import { Lock } from 'lucide-react';
import securityImage from '../../assets/5.png';

const SecuritySection = () => {
    return (
        <section className="security-section">
            <div className="security-container">
                <div className="security-visual">
                    <img
                        src={securityImage}
                        alt="Ledger Security Visual"
                        className="iphone-mockup"
                    />
                </div>
                <div className="security-content">
                    <h2 className="security-title">
                        Physically secure your transactions with <br />
                        <span className="purple-text">Ledger crypto wallets</span>
                        <Lock className="lock-icon" size={32} />
                    </h2>
                </div>
            </div>
        </section>
    );
};

export default SecuritySection;
