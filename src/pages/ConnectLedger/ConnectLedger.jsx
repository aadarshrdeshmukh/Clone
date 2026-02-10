import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ConnectLedger.css';
import ledgerLogo from '../../assets/ledger-logo.svg';
import connectionIllustration from '../../assets/9.png';

const ConnectLedger = () => {
    const navigate = useNavigate();
    const [isWireless, setIsWireless] = useState(false);
    const [progress, setProgress] = useState(50);
    const [step, setStep] = useState(2);

    useEffect(() => {
        let animationFrameId;

        if (isWireless && progress < 100) {
            const startTime = Date.now();
            const duration = 5000; // 5 seconds
            const startProgress = 50;

            const animate = () => {
                const elapsed = Date.now() - startTime;
                const newProgress = Math.min(startProgress + (elapsed / duration) * 50, 100);

                setProgress(newProgress);

                // We use the functional update or just check the local logic
                // to avoid adding 'step' to dependencies
                if (newProgress >= 75) {
                    setStep(3);
                }

                if (newProgress < 100) {
                    animationFrameId = requestAnimationFrame(animate);
                }
            };

            animationFrameId = requestAnimationFrame(animate);
        }

        return () => {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
        };
    }, [isWireless]);

    const handleBack = () => {
        navigate('/select-device');
    };

    return (
        <div className="connect-ledger-page">
            {/* Left Sidebar */}
            <div className="connect-sidebar">
                <div className="sidebar-logo">
                    <img src={ledgerLogo} alt="Ledger" className="ledger-logo-sidebar" />
                </div>

                <div className="sidebar-illustration">
                    <img src={connectionIllustration} alt="Connection Illustration" className="illustration-img" />
                </div>
            </div>

            {/* Main Content */}
            <div className="connect-main">
                {/* Progress Area */}
                <div className="progress-section">
                    <div className="progress-track-wrapper">
                        <div className="progress-line-track">
                            <div
                                className="progress-line-fill"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                        <div
                            className="progress-indicator-box"
                            style={{ left: `${progress}%` }}
                        >
                            <span className="step-number">{step}</span>
                            <span className="progress-label">
                                {progress < 100 ? 'CONNECT LEDGER' : 'CONNECTED'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="connect-content">
                    {progress < 100 ? (
                        <>
                            <h1 className="connect-title">{step === 2 ? 'CONNECT LEDGER' : 'PROCESSING...'}</h1>
                            <p className="connect-warning" style={{ color: step === 3 ? '#fff' : 'inherit' }}>
                                {step === 2
                                    ? 'Please confirm you want to connect your ledger wirelessly.'
                                    : 'Establishing secure connection...'}
                            </p>

                            {step === 2 && (
                                <div className="wireless-toggle">
                                    <label className="toggle-container">
                                        <input
                                            type="checkbox"
                                            checked={isWireless}
                                            onChange={(e) => setIsWireless(e.target.checked)}
                                            className="toggle-input"
                                        />
                                        <span className="toggle-slider"></span>
                                    </label>
                                    <span className="toggle-label">I want to run this check wirelessly.</span>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="success-view">
                            <h1 className="connect-title">READY TO GO!</h1>
                            <p className="connect-warning" style={{ color: '#fff' }}>
                                Your Ledger device is connected successfully.
                            </p>
                        </div>
                    )}
                </div>

                {/* Navigation Buttons */}
                <div className="connect-navigation">
                    <button className="nav-button back-btn" onClick={handleBack}>
                        ← Back
                    </button>
                    <button
                        className={`nav-button next-btn ${progress === 100 ? 'active' : ''}`}
                        disabled={progress < 100}
                        onClick={() => navigate('/')}
                    >
                        Finish →
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConnectLedger;
