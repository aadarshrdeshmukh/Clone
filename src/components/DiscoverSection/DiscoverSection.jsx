
import React from 'react';
import './DiscoverSection.css';
import { ArrowRight } from 'lucide-react';

const DiscoverSection = () => {
    return (
        <section className="discover-section">
            <div className="discover-container">
                <h2 className="discover-title">
                    Discover what <br />
                    <span className="purple-text">security feels like</span>
                </h2>
                <button className="discover-shop-btn">
                    Shop our wallets <ArrowRight size={18} />
                </button>
            </div>
        </section>
    );
};

export default DiscoverSection;
