
import React, { useState } from 'react';
import './FAQSection.css';
import { ChevronRight } from 'lucide-react';

const faqItems = [
    {
        id: 1,
        question: 'What is a crypto wallet?',
        answer: 'Thinking about buying crypto or NFTs? You\'ll need a crypto wallet. When you create a wallet, two keys are generated: a private one and a public one. The wallet stores your keys and enables you to sign transactions, generate new addresses, initiate transfers, track portfolio balances, manage your crypto, and interact with dApps.'
    },
    {
        id: 2,
        question: 'How do crypto wallets work?',
        answer: 'Crypto wallets don\'t technically store your coins. Instead, they store the private key that gives you access to your coins on the blockchain. When you send crypto, you use your private key to sign a transaction, proving you own the assets.'
    },
    {
        id: 3,
        question: 'What are the different types of crypto wallets?',
        answer: 'There are hot wallets (connected to the internet) and cold wallets (offline). Hot wallets are convenient for frequent trading but more vulnerable. Cold wallets, like Ledger hardware wallets, provide maximum security by keeping your keys offline.'
    },
    {
        id: 4,
        question: 'Why do I need a hardware wallet?',
        answer: 'A hardware wallet keeps your private keys isolated from your computer or phone, which are vulnerable to hacks. By requiring physical button presses to confirm transactions, Ledger ensures that no one can steal your funds remotely.'
    },
    {
        id: 5,
        question: 'How to get a crypto wallet?',
        answer: 'You can start by choosing a Ledger hardware wallet that fits your needs. Once you have your device, you\'ll set it up using the Ledger Live app, which will guide you through creating your recovery phrase and installing apps for different cryptocurrencies.'
    }
];

const FAQSection = () => {
    const [activeId, setActiveId] = useState(1);

    const activeItem = faqItems.find(item => item.id === activeId);

    return (
        <section className="faq-section">
            <div className="faq-container">
                <div className="faq-header">
                    <h2 className="faq-title">FAQ</h2>
                    <p className="faq-subtitle">Find answers to some of the most common questions.</p>
                </div>

                <div className="faq-content-grid">
                    <div className="faq-accordion">
                        {faqItems.map((item) => (
                            <div
                                key={item.id}
                                className={`faq-item ${activeId === item.id ? 'active' : ''}`}
                                onClick={() => setActiveId(item.id)}
                            >
                                <span className="faq-question">{item.question}</span>
                                <ChevronRight size={18} className="faq-icon" />
                            </div>
                        ))}
                    </div>

                    <div className="faq-display-area">
                        <div className="faq-answer-block">
                            <p>{activeItem?.answer}</p>
                            {activeId === 1 && (
                                <p className="faq-additional-info">
                                    Crypto wallets come in many forms, from hardware wallets, like Ledger\'s, to mobile apps that you can download on your phone or tablet.
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                <p className="faq-disclaimer">
                    *Crypto transaction services are provided by third-party providers. Ledger provides no advice or recommendations on use of these third-party services.
                </p>
            </div>
        </section>
    );
};

export default FAQSection;
