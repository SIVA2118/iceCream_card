import React from 'react';
import './JuicePage.css';
import juiceHeroImg from '../assets/fresh_juice_display.png';

const JuicePage = React.forwardRef((props, ref) => {
    const juices = [
        { id: 1, name: "Sugarcane Juice", price: "40" },
        { id: 2, name: "Lemon Juice", price: "30" },
        { id: 3, name: "Lemon Mint Juice", price: "35" },
        { id: 4, name: "Sweet Lime (Mosambi)", price: "50" },
        { id: 5, name: "Orange Juice", price: "50" },
        { id: 6, name: "Watermelon Juice", price: "40" },
        { id: 7, name: "Pineapple Juice", price: "50" },
        { id: 8, name: "Grape Juice", price: "45" } // Added Grape as 8th to balance 
    ];

    // Split into 2 columns
    const col1 = juices.slice(0, 4);
    const col2 = juices.slice(4, 8);

    return (
        <div className="page juice-page" ref={ref}>
            {/* Header Section */}
            <div className="juice-header">
                <h3 className="juice-sub-header">FRESH JUICE BAR</h3>
                <h1 className="juice-main-title">Get Freshen Up</h1>
            </div>

            {/* List Section */}
            <div className="juice-content">
                <div className="juice-list-container">
                    {/* Column 1 */}
                    <div className="juice-col">
                        {col1.map((item) => (
                            <div key={item.id} className="juice-item">
                                <div className="juice-badge">{item.id}</div>
                                <div className="juice-details">
                                    <div className="juice-name-row">
                                        <span className="juice-name">{item.name}</span>
                                        {/* <span className="juice-price">{item.price}</span> */}
                                    </div>
                                    <p className="juice-desc">Freshly squeezed natural taste.</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Column 2 */}
                    <div className="juice-col">
                        {col2.map((item) => (
                            <div key={item.id} className="juice-item">
                                <div className="juice-badge">{item.id}</div>
                                <div className="juice-details">
                                    <div className="juice-name-row">
                                        <span className="juice-name">{item.name}</span>
                                        {/* <span className="juice-price">{item.price}</span> */}
                                    </div>
                                    <p className="juice-desc">No added preservatives.</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Image Section */}
            <div className="juice-footer-image">
                <div className="torn-paper-edge"></div>
                <img src={juiceHeroImg} alt="Fresh Juices" className="hero-juice-img" />
            </div>

            <div className="page-number">{props.pageNumber}</div>
        </div>
    );
});

export default JuicePage;
