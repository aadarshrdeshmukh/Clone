import './MainFooter.css';
import { ChevronDown } from 'lucide-react';

const footerData = {
    products: {
        title: 'Products',
        links: ['Hardware Wallet', 'Ledger Stax', 'Ledger Flex', 'Ledger Nano X', 'Ledger Nano S Plus', 'Compare our devices', 'Bundles', 'Accessories', 'All products', 'Downloads']
    },
    cryptoAssets: {
        title: 'Crypto Assets',
        links: ['Bitcoin wallet', 'Ethereum wallet', 'Solana wallet', 'Cardano wallet', 'XRP wallet', 'Monero wallet', 'USDT wallet', 'See all assets']
    },
    cryptoServices: {
        title: 'Crypto Services',
        links: ['Crypto Prices', 'Buying crypto', 'Staking crypto', 'Swapping crypto']
    },
    forBusiness: {
        title: 'For Business',
        links: ['Ledger Enterprise Solutions']
    },
    forStartups: {
        title: 'For Startups',
        links: ['Funding from Ledger Cathay Capital']
    },
    forDevelopers: {
        title: 'For Developers',
        links: ['The Developer Portal']
    },
    getStarted: {
        title: 'Get started',
        links: ['Start using your Ledger device', 'Compatible wallets and services', 'How to buy Bitcoin', 'Guide before buying bitcoin', 'Bitcoin Hardware Wallet']
    },
    seeAlso: {
        title: 'See also',
        links: ['Support', 'Bounty program', 'Resellers', 'Ledger Press Kit', 'Affiliates', 'Status', 'Developers', 'Partners']
    },
    careers: {
        title: 'Careers',
        links: ['Join us', 'All jobs']
    },
    about: {
        title: 'About',
        links: ['Our vision', 'Ledger Academy', 'The company', 'The people', 'Diversity', 'Blog']
    },
    legal: {
        title: 'Legal',
        links: ['Legal Center', 'Sales Terms and Conditions', 'Privacy Policy', 'Cookie Policy', 'Disclaimers']
    }
};

const MainFooter = () => {
    return (
        <footer className="main-footer">
            <div className="main-footer-container">
                <div className="footer-left">
                    <div className="footer-logo">
                        <span className="logo-bracket">[</span>
                        <span className="logo-text">LEDGER</span>
                        <span className="logo-bracket">]</span>
                    </div>

                    <button className="language-selector">
                        ENGLISH <ChevronDown size={14} />
                    </button>

                    <div className="footer-copyright">
                        <p>Copyright © Ledger SAS. All rights reserved. Ledger, Ledger Stax, Ledger Nano S, Ledger Vault, Bolos are trademarks owned by Ledger SAS.</p>
                        <p className="footer-address">106 rue du Temple, 75003 Paris, France</p>
                    </div>

                    <div className="payment-methods">
                        <span className="payment-label">Payment methods</span>
                        <div className="payment-icons">
                            {/* Simplified payment icons as text/shapes for parity */}
                            <span className="p-icon">PayPal</span>
                            <span className="p-icon">crypto.com Pay</span>
                            <span className="p-icon">GPay</span>
                            <div className="p-icon-row">
                                <span className="p-icon">VISA</span>
                                <span className="p-icon">MC</span>
                                <span className="p-icon">AE</span>
                                <span className="p-icon">BC</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-columns-grid">
                    <div className="footer-col">
                        <div className="footer-section">
                            <h4>{footerData.products.title}</h4>
                            <ul>{footerData.products.links.map(l => <li key={l}>{l}</li>)}</ul>
                        </div>
                        <div className="footer-section">
                            <h4>{footerData.cryptoAssets.title}</h4>
                            <ul>{footerData.cryptoAssets.links.map(l => <li key={l}>{l}</li>)}</ul>
                        </div>
                        <div className="footer-section">
                            <h4>{footerData.cryptoServices.title}</h4>
                            <ul>{footerData.cryptoServices.links.map(l => <li key={l}>{l}</li>)}</ul>
                        </div>
                    </div>

                    <div className="footer-col">
                        <div className="footer-section">
                            <h4>{footerData.forBusiness.title}</h4>
                            <ul>{footerData.forBusiness.links.map(l => <li key={l}>{l}</li>)}</ul>
                        </div>
                        <div className="footer-section">
                            <h4>{footerData.forStartups.title}</h4>
                            <ul>{footerData.forStartups.links.map(l => <li key={l}>{l}</li>)}</ul>
                        </div>
                        <div className="footer-section">
                            <h4>{footerData.forDevelopers.title}</h4>
                            <ul>{footerData.forDevelopers.links.map(l => <li key={l}>{l}</li>)}</ul>
                        </div>
                        <div className="footer-section">
                            <h4>{footerData.getStarted.title}</h4>
                            <ul>{footerData.getStarted.links.map(l => <li key={l}>{l}</li>)}</ul>
                        </div>
                        <div className="footer-section">
                            <h4>{footerData.seeAlso.title}</h4>
                            <ul>{footerData.seeAlso.links.map(l => <li key={l}>{l}</li>)}</ul>
                        </div>
                    </div>

                    <div className="footer-col">
                        <div className="footer-section">
                            <h4>{footerData.careers.title}</h4>
                            <ul>{footerData.careers.links.map(l => <li key={l}>{l}</li>)}</ul>
                        </div>
                        <div className="footer-section">
                            <h4>{footerData.about.title}</h4>
                            <ul>{footerData.about.links.map(l => <li key={l}>{l}</li>)}</ul>
                        </div>
                        <div className="footer-section">
                            <h4>{footerData.legal.title}</h4>
                            <ul>{footerData.legal.links.map(l => <li key={l}>{l}</li>)}</ul>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default MainFooter;
