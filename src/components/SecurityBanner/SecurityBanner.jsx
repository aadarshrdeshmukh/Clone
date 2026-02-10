
import React from 'react';
import './SecurityBanner.css';

const SecurityBanner = () => {
    return (
        <section className="security-banner-section">
            <div className="security-banner-container">
                <div className="security-banner-content">
                    <h2 className="security-banner-title">Crypto security made easy</h2>
                    <p className="security-banner-description">
                        Ledger is the easiest and safest way to secure crypto, <br />
                        digital assets, and your peace of mind.
                    </p>
                    <button className="security-banner-button">View Ledger wallets</button>
                </div>
            </div>
        </section>
    );
};

export default SecurityBanner;
