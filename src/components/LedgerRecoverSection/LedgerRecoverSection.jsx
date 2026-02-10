
import React from 'react';
import './LedgerRecoverSection.css';
import { ArrowRight } from 'lucide-react';
import recoverImage from '../../assets/Recover.png';

const LedgerRecoverSection = () => {
    return (
        <section className="ledger-recover-section">
            <div className="ledger-recover-container">
                <div className="ledger-recover-box">
                    <div className="recover-visual">
                        <img
                            src={recoverImage}
                            alt="Ledger Recover Mobile and Device"
                            className="recover-img"
                        />
                    </div>
                    <div className="recover-content">
                        <div className="recover-badge">
                            <span className="badge-bracket">[</span>
                            <span className="badge-text">LEDGER RECOVER</span>
                            <span className="badge-bracket">]</span>
                        </div>
                        <h2 className="recover-title">Never lose access to your wallet</h2>
                        <p className="recover-description">
                            Secure peace of mind with Ledger Recover. Restore access to your crypto wallet in case of a lost, damaged, or out of reach Secret Recovery Phrase.
                        </p>
                        <a href="#" className="recover-link">
                            Learn more about Ledger Recover <ArrowRight size={16} />
                        </a>
                        <p className="service-provider">Service provided by Coincover</p>
                    </div>

                    {/* Corner Markers */}
                    <div className="corner-marker top-left"></div>
                    <div className="corner-marker top-right"></div>
                    <div className="corner-marker bottom-left"></div>
                    <div className="corner-marker bottom-right"></div>
                </div>
            </div>
        </section>
    );
};

export default LedgerRecoverSection;
