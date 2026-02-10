import { useNavigate } from 'react-router-dom';
import './GetStarted.css';
import deviceImage from '../../assets/home_page.png';
import ledgerLogo from '../../assets/ledger-logo.svg';

const GetStarted = () => {
    const navigate = useNavigate();

    const handleGetStarted = () => {
        navigate('/select-device');
    };

    return (
        <div className="get-started-page">
            <div className="get-started-sidebar">
                <div className="get-started-logo">
                    <img src={ledgerLogo} alt="Ledger" className="logo-image" />
                </div>

                <h1 className="get-started-title">
                    THE MOST SECURE CRYPTOCURRENCY &NFT WALLET
                </h1>

                <button className="get-started-cta" onClick={handleGetStarted}>
                    Get started →
                </button>

                <div className="get-started-terms">
                    <p>By tapping "Get started" you consent and agree to our</p>
                    <div className="terms-links">
                        <a href="#terms">Terms of Service</a>
                        <span> and </span>
                        <a href="#privacy">Privacy Policy</a>
                    </div>
                </div>
            </div>

            <div className="get-started-main">
                <div className="device-container">
                    <img src={deviceImage} alt="Ledger Hardware Wallet" className="device-image" />
                </div>
            </div>
        </div>
    );
};

export default GetStarted;
