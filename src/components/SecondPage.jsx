import React from 'react';
import './SecondPage.css';
import sundaeImg from '../assets/ice-cream-sundae.png';
import instaQr from '../assets/insta_qr.png';

const SecondPage = React.forwardRef((props, ref) => {
    return (
        <div className="page second-page" ref={ref}>
            {/* Top Red Splash Area */}
            <div className="top-splash">
                <h1 className="promo-title">Ice Cream</h1>
                <h1 className="promo-subtitle">world</h1>

                {/* Decorative Dashes */}
                <div className="dash-deco top-right-dash"></div>
            </div>

            {/* Discount Badge */}
            <div className="discount-badge">
                <span className="discount-value">welcome</span>
                <span className="discount-label">familys</span>
            </div>

            {/* Main Image */}
            <div className="main-image-container">
                {/* Wafer decoration (CSS or part of image) could be added here */}
                <img src={sundaeImg} alt="Delicious Sundae" className="promo-image" />
            </div>

            {/* Bottom Red Splash Area */}
            <div className="bottom-splash">
                <div className="cafe-branding">
                    {/* Simple Cafe Icon Placeholder */}
                    <div className="cafe-icon">
                        <span>🍨</span>
                    </div>
                    <span className="cafe-name">Sri vaari & co</span>
                </div>

                <div className="qr-code-placeholder">
                    <img src={instaQr} alt="Scan for Menu" className="qr-img" />
                </div>
            </div>
        </div>
    );
});

export default SecondPage;
