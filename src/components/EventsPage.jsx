import React from 'react';
import './EventsPage.css';

const EventsPage = React.forwardRef((props, ref) => {
    // Default categories if none provided
    const { categories = [], pageTitle = "Balloon Printing & Decor", pageNumber, customImages = [] } = props;

    return (
        <div className="page events-page" ref={ref}>
            <div className="menu-header-curve simple-header">
                <div className="header-content">
                    <h1 className="brand-name" style={{ fontSize: '1.5rem' }}>Events & Services</h1>
                    <h2 className="brand-sub" style={{ fontSize: '1rem' }}>{pageTitle}</h2>
                </div>
            </div>

            <div className="events-content-scroll">

                {/* Balloon Images Decoration */}
                {customImages.length > 0 && (
                    <div className="balloon-decoration" style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '10px',
                        marginBottom: '10px'
                    }}>
                        {customImages.map((img, i) => (
                            <img key={i} src={img} alt="Balloons" style={{ height: '60px', objectFit: 'contain' }} />
                        ))}
                    </div>
                )}

                <div className="events-grid">
                    {categories.map((cat, index) => (
                        <div key={index} className="event-category">
                            <h3 className="category-title">{cat.title}</h3>
                            <ul className="category-list">
                                {cat.items.map((item, i) => (
                                    <li key={i} className="category-item">{item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            <div className="page-number">{props.pageNumber}</div>
        </div>
    );
});

export default EventsPage;
