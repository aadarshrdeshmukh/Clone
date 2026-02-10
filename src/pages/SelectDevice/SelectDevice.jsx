import { useNavigate } from 'react-router-dom';
import './SelectDevice.css';
import ledgerLogo from '../../assets/ledger-logo.svg';
import ledgerStax from '../../assets/Ledger Stax.png';
import ledgerFlex from '../../assets/Ledger Flex.png';
import ledgerNanoS from '../../assets/Ledger Nano S.png';
import ledgerNanoSPlus from '../../assets/Ledger Nano S &Plus.png';
import ledgerNanoX from '../../assets/Ledger Nano X.png';

const devices = [
    {
        id: 'stax',
        name: 'Ledger Stax',
        image: ledgerStax
    },
    {
        id: 'flex',
        name: 'Ledger Flex',
        image: ledgerFlex
    },
    {
        id: 'nano-s',
        name: 'Ledger Nano S',
        image: ledgerNanoS
    },
    {
        id: 'nano-s-plus',
        name: 'Ledger Nano S &Plus',
        image: ledgerNanoSPlus
    },
    {
        id: 'nano-x',
        name: 'Ledger Nano X',
        image: ledgerNanoX
    }
];

const SelectDevice = () => {
    const navigate = useNavigate();

    const handleBack = () => {
        navigate('/landing');
    };

    const handleDeviceClick = (deviceId) => {
        navigate('/connect-ledger');
    };

    return (
        <div className="select-device-page">
            <button className="back-button" onClick={handleBack}>
                ← Previous
            </button>

            <div className="select-device-header">
                <img src={ledgerLogo} alt="Ledger" className="select-logo" />
                <h1 className="select-title">SELECT YOUR DEVICE</h1>
            </div>

            <div className="devices-grid">
                {devices.map((device) => (
                    <div
                        key={device.id}
                        className="device-card"
                        onClick={() => handleDeviceClick(device.id)}
                    >
                        <div className="device-image-container">
                            <img src={device.image} alt={device.name} className="device-img" />
                        </div>
                        <h3 className="device-name">{device.name}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SelectDevice;
