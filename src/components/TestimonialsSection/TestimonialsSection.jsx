
import React from 'react';
import './TestimonialsSection.css';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        quote: "Ledger = peace of mind. I'm sure some of us know that unsettling feeling when you know you need a Ledger but haven't quite organized yourself to get it sorted. If I did it all again, I'd start with having a Ledger.",
        author: "Janet Onagah",
        handle: "@Janet_Oganah",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Janet"
    },
    {
        id: 2,
        quote: "I got hacked in January and lost 1000s worth of NFTs. I felt disgusted, lost, and willing to quit. Until my friend told me he's ordering a Ledger. So, we bought the duo deal. Since then, I've been sleeping.",
        author: "PrimeNic.eth",
        handle: "@primenic_eth",
        avatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=PrimeNic"
    },
    {
        id: 3,
        quote: "I use multiple Ledgers. Different colours = different uses. Public Wallet. Never touch long term storage. Day to day fund holdings. A back up just in case.",
        author: "Winny.eth",
        handle: "@winnyeth",
        avatar: "https://api.dicebear.com/7.x/bottts-neutral/svg?seed=Winny"
    },
    {
        id: 4,
        quote: "I have several Ledgers. For long term storage, for minting, for daily use. It's the best way to secure most NFTs and any significant amount of crypto.",
        author: "CoolCat.eth",
        handle: "@coolcat_eth",
        avatar: "https://api.dicebear.com/7.x/pixel-art/svg?seed=CoolCat"
    }
];

const TestimonialsSection = () => {
    return (
        <section className="testimonials-section">
            <div className="testimonials-container">
                <header className="testimonials-header">
                    <h2 className="testimonials-title">Testimonials</h2>
                    <div className="testimonials-nav">
                        <button className="nav-btn"><ChevronLeft size={20} /></button>
                        <button className="nav-btn"><ChevronRight size={20} /></button>
                    </div>
                </header>

                <div className="testimonials-grid">
                    {testimonials.map((t) => (
                        <div key={t.id} className="testimonial-card">
                            <p className="testimonial-quote">"{t.quote}"</p>
                            <div className="testimonial-footer">
                                <img src={t.avatar} alt={t.author} className="testimonial-avatar" />
                                <div className="testimonial-info">
                                    <span className="testimonial-name">{t.author}</span>
                                    <span className="testimonial-handle">{t.handle}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
