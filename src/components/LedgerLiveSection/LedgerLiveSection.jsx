
import React from 'react';
import './LedgerLiveSection.css';
import { ArrowRight } from 'lucide-react';
import image6 from '../../assets/6.png';
import image7 from '../../assets/7.png';
import image8 from '../../assets/8.png';

const features = [
    {
        title: 'Buying, selling and swapping',
        description: 'Ledger Live can be used to connect your hardware wallet to cryptoasset and fiat on-ramps.',
        linkText: 'Find out more about Ledger Live here',
        image: image6
    },
    {
        title: 'Staking crypto',
        description: 'It is possible to get rewards by staking ETH, SOL, ATOM, ADA and several other coins and tokens.',
        linkText: 'Learn more about staking',
        image: image7
    },
    {
        title: 'Stay on top of your assets',
        description: 'Browse and compare a wide range of services and providers',
        linkText: 'See supported crypto',
        image: image8
    }
];

const LedgerLiveSection = () => {
    return (
        <section className="ledger-live-section">
            <div className="ledger-live-container">
                <header className="ledger-live-header">
                    <div className="header-text-group">
                        <h2 className="ll-title">
                            <span className="purple-text">Ledger Live</span> — The crypto companion app <br /> for your Ledger crypto wallet
                        </h2>
                        <p className="ll-subtitle">
                            With Ledger Live, it's possible to manage and stake your digital assets, all from one place
                        </p>
                    </div>
                    <div className="ll-badge-wrapper">
                        <span className="badge-bracket">[</span>
                        <span className="ll-badge-text">AVAILABLE ON MOBILE & DESKTOP</span>
                        <span className="badge-bracket">]</span>
                    </div>
                </header>

                <div className="ll-feature-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="ll-feature-card">
                            <div className="ll-card-visual">
                                <img src={feature.image} alt={feature.title} className="ll-iphone-img" />
                            </div>
                            <div className="ll-card-info">
                                <h3 className="ll-card-title">{feature.title}</h3>
                                <p className="ll-card-desc">{feature.description}</p>
                                <a href="#" className="ll-card-link">
                                    {feature.linkText} <ArrowRight size={16} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LedgerLiveSection;
