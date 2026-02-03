import React from 'react';
import './FrontPage.css';
import amulLogo from '../assets/amul_logo.png';
import brandLogo from '../assets/logo.png';
import textLogo from '../assets/text_logo.png';
// Using public folder path for shared resources
const dishImage = '/ice-cream.png';

const FrontPage = React.forwardRef((props, ref) => {
    return (
        <div className="page front-page" ref={ref}>

            {/* Top Leaf Decoration (Simple CSS/SVG substitute) */}
            <div className="top-floral-border">
                <span className="t-leaf">🌿</span>
                <span className="t-leaf">🌿</span>
                <span className="t-leaf">🌿</span>
                <span className="t-leaf">🌿</span>
            </div>

            {/* Amul Logo and Text Logo Top Left */}
            <div className="amul-corner">
                <img src={amulLogo} alt="Amul" className="amul-logo" />
                {/* <img src={textLogo} alt="The Taste of India" className="text-logo" /> */}
            </div>

            {/* Main Branding */}
            <div className="brand-container">
                <div className="brand-circle">
                    <img src={brandLogo} alt="Brand Logo" className="brand-logo-img" />
                </div>
                <div className="brand-title-row">
                    <h1 className="main-title-green">Sri Vaari</h1>
                    <h2 className="sub-title-brown">& Co</h2>
                </div>
            </div>

            {/* Menu Separator */}
            <div className="menu-header">
                <div className="menu-line"></div>
                <span> MENU </span>
                <div className="menu-line"></div>
            </div>

            {/* Services / Cuisines */}
            <div className="services-list">
                <span className="service-item">Catering</span>
                <span className="service-item">Events</span>
                <span className="service-item">Review</span>
                <span className="service-item">Orders</span>
            </div>

            {/* Central Dish Image */}


            {/* Footer Section */}
            <div className="footer-curved">
                <div className="footer-content">
                    <div className="footer-phone">
                        <span className="phone-icon">📞</span>
                        <span>9894314434</span>
                    </div>
                    <div className="footer-features">
                        <span>Pure Veg</span>
                        <span>•</span>
                        <span>Hygiene</span>
                        <span>•</span>
                        <span>Quality</span>
                    </div>
                </div>
            </div>

        </div>
    );
});

export default FrontPage;
