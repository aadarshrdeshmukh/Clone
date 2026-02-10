
import React from 'react';
import './CryptoSupportSection.css';

const cryptoIcons = [
    { name: 'Polkadot', url: 'https://cryptologos.cc/logos/polkadot-new-dot-logo.svg' },
    { name: 'Bitcoin', url: 'https://cryptologos.cc/logos/bitcoin-btc-logo.svg' },
    { name: 'Litecoin', url: 'https://cryptologos.cc/logos/litecoin-ltc-logo.svg' },
    { name: 'Dai', url: 'https://cryptologos.cc/logos/multi-collateral-dai-dai-logo.svg' },
    { name: 'Shiba Inu', url: 'https://cryptologos.cc/logos/shiba-inu-shib-logo.svg' },
    { name: 'Uniswap', url: 'https://cryptologos.cc/logos/uniswap-uni-logo.svg' },
    { name: 'Optimism', url: 'https://cryptologos.cc/logos/optimism-ethereum-op-logo.svg' },
    { name: 'Arbitrum', url: 'https://cryptologos.cc/logos/arbitrum-arb-logo.svg' },
    { name: 'USDC', url: 'https://cryptologos.cc/logos/usd-coin-usdc-logo.svg' }
];

const CryptoSupportSection = () => {
    return (
        <section className="crypto-support">
            <div className="crypto-support-container">
                <div className="crypto-support-header">
                    <div className="crypto-support-text">
                        <h2 className="crypto-support-title">Thousands of supported coins and tokens</h2>
                        <p className="crypto-support-subtitle">Bitcoin, Ethereum, USDT, Solana and more...</p>
                    </div>
                    <button className="crypto-support-button">See all supported cryptos</button>
                </div>
                <div className="crypto-icons-grid">
                    {cryptoIcons.map((crypto, index) => (
                        <div key={index} className="crypto-icon-item">
                            <img src={crypto.url} alt={crypto.name} className="crypto-icon-img" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CryptoSupportSection;
