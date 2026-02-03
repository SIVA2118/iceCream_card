import React from 'react';
import './MenuPage.css';
import scoopImg from '../assets/ice-cream-scoop.png';
import coneImg from '../assets/ice-cream-cone.png';
import sundaeImg from '../assets/ice-cream-sundae.png';

const MenuPage = React.forwardRef((props, ref) => {
    // If no items provided, default to empty array
    const { items = [], pageTitle = "Regular Flavours", pageNumber, customIcons } = props;

    // Use custom icons if provided, otherwise default to ice cream icons
    const icons = customIcons || [scoopImg, coneImg, sundaeImg];

    // Helper to render an item row
    const renderItem = (item, index) => {
        // Cycle through icons based on the item's overall index (simulated here with local index)
        const iconSrc = icons[index % icons.length];

        return (
            <div key={index} className="menu-item-card">
                {/* Image interaction */}
                <div className="item-image-placeholder">
                    <img src={iconSrc} alt="Ice Cream" className="ice-cream-img" />
                </div>
                <div className="item-details">
                    <h3 className="item-title">{item}</h3>
                    <p className="item-desc">Rich and creamy delight.</p>
                </div>
            </div>
        );
    };

    return (
        <div className="page menu-page" ref={ref}>
            {/* Curved Header */}
            <div className="menu-header-curve">
                <div className="header-content">
                    {/* Chef/Girl Icon Placeholder */}
                    <h1 className="brand-name">Sri Vaari & co</h1>
                    <h2 className="brand-sub">Ice Cream</h2>
                </div>
            </div>

            {/* Content Area - 2 Columns */}
            <div className="menu-content-scroll">
                <h2 className="section-title">{pageTitle}</h2>
                <div className="menu-grid">
                    {items.map(renderItem)}
                </div>
            </div>
            <div className="page-number">{pageNumber}</div>
        </div>
    );
});

export default MenuPage;
