
import React from 'react';
import './ProductGrid.css';
import { ArrowRight, Star } from 'lucide-react';
import image2 from '../../assets/2.png';
import image3 from '../../assets/3.png';
import image4 from '../../assets/4.png';

const products = [
    {
        id: 1,
        name: 'Ledger Flex™',
        isNew: true,
        badge: 'SECURE TOUCHSCREEN',
        description: 'Designed with accessible sizing, enjoy the all new secure touchscreen user experience to manage crypto and NFTs.',
        image: image2
    },
    {
        id: 2,
        name: 'Ledger Stax™',
        isNew: true,
        badge: 'MAGNET SHELL INCLUDED',
        description: 'The most premium secure touchscreen hardware wallet to protect and manage crypto and NFTs.',
        image: image3
    },
    {
        id: 3,
        name: 'Ledger Nano Range',
        isNew: false,
        badge: 'ESSENTIALS',
        description: 'Our classic entry-level hardware wallets built with all the essentials to secure your digital assets.',
        rating: {
            score: '4.5/5',
            reviews: '13 011 Reviews'
        },
        image: image4
    }
];

const ProductGrid = () => {
    return (
        <section className="product-grid-section">
            <div className="grid-header">
                <h2 className="grid-title">Find the right Ledger hardware wallet for you</h2>
                <button className="compare-btn">
                    Compare Ledger wallets <ArrowRight size={16} />
                </button>
            </div>

            <div className="products-container">
                {products.map((product) => (
                    <div key={product.id} className="product-card">
                        <div className="card-top">
                            {product.isNew && (
                                <div className="new-badge-wrapper">
                                    <span className="badge-bracket">[</span>
                                    <span className="new-text">NEW</span>
                                    <span className="badge-bracket">]</span>
                                </div>
                            )}
                        </div>

                        <div className="card-image-content">
                            <img src={product.image} alt={product.name} className="product-img-main" />
                        </div>

                        <div className="card-info">
                            <h3 className="product-name">{product.name}</h3>

                            <div className="feature-badge-container">
                                <span className="badge-bracket">[</span>
                                <span className="feature-badge-box">{product.badge}</span>
                                <span className="badge-bracket">]</span>
                            </div>

                            <p className="product-desc">{product.description}</p>

                            {product.rating && (
                                <div className="product-rating">
                                    <div className="stars">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} fill={i < 4 ? "#fff" : "transparent"} stroke={i < 4 ? "#fff" : "rgba(255,255,255,0.4)"} />
                                        ))}
                                    </div>
                                    <span className="rating-text">{product.rating.score} — {product.rating.reviews}</span>
                                </div>
                            )}

                            <a href="#" className="discover-link">
                                Discover now <ArrowRight size={16} />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProductGrid;
