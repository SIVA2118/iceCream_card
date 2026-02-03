import React from 'react';
import HTMLFlipBook from 'react-pageflip';
import './Book.css';
import FrontPage from './FrontPage';
import SecondPage from './SecondPage';
import MenuPage from './MenuPage';
import EventsPage from './EventsPage';
import JuicePage from './JuicePage';
import PopcornPage from './PopcornPage';

// Import Beeda Images
import sweetPaanImg from '../assets/sweet_paan_green.png';
import firePaanImg from '../assets/fire_paan.png';
import chocolatePaanImg from '../assets/chocolate_paan.png';
import dryFruitPaanImg from '../assets/dry_fruit_paan.png';

// Data for Regular Flavours
const regularFlavors = [
    "Vanilla", "Chocolate", "Strawberry", "Mango", "Coffee",
    "Tutti Frutti", "Fresh Strawberry", "Fresh Mango", "Musk Melon", "Pineapple",
    "Pina Colada", "Berry Dazzle", "Fresh Jamun", "Chikoo", "Jackfruit",
    "Choco Malt", "Choco Cracker", "Shalimar", "2 in 1 (Vanilla–Strawberry)", "Van Orange Green"
];

// Data for Special Flavours
const specialFlavors = [
    "Afghan Dry Fruit", "American Nuts", "Shahi Anjir", "Kaju Draksh", "Pan Nawabi",
    "Black Currant", "Sitaphal", "Tender Coconut", "Choco Chips", "Cookies n Cream",
    "Chocolate Brownie", "Belgian Chocolate", "Roasted Almond", "Creamy Almond", "Raj Bhog",
    "Kesar Pista", "Falooda", "Lotus Biscoff", "Salted Caramel", "Kulfi & Khaas",
    "Meva Rabdi", "MoroccanDry Fruit", "Nolen Gur", "Green Pista", "Thandai"
];

// Import Balloon Images
import colorfulBalloonsImg from '../assets/colorful_balloons.png';
import goldBalloonsImg from '../assets/gold_wedding_balloons.png';

// Data for Beeda
const beedaFlavors = [
    "Sweet Beeda", "Fire Beeda", "Classic Beeda", "Meetha Paan Beeda",
    "Gulkand Beeda", "Rose Beeda", "Chocolate Beeda", "Dry Fruit Beeda",
    "Mint Beeda", "Royal Beeda", "Premium Beeda"
];

// Data for Events Part 1 (Birthday, Wedding, Love)
const eventsPart1 = [
    {
        title: "🎂 Birthday Balloon Name Printing",
        items: [
            "Happy Birthday Name Balloon", "Kids Birthday Name Balloon", "1st Birthday Name Balloon",
            "Milestone Birthday (18th / 25th / 50th)", "Theme Birthday Name Balloon", "Cartoon Name Balloon",
            "Crown Name Balloon", "Number + Name Balloon", "Jumbo Birthday Name Balloon"
        ]
    },
    {
        title: "💍 Wedding / Engagement Events",
        items: [
            "Bride Name Balloon", "Groom Name Balloon", "Couple Name Balloon",
            "Wedding Welcome Balloon", "Engagement Name Balloon", "Ring Ceremony Balloon",
            "Reception Name Balloon", "Mr & Mrs Name Balloon"
        ]
    },
    {
        title: "❤️ Love / Couple Events",
        items: [
            "Anniversary Name Balloon", "Proposal Name Balloon", "Love Name Balloon",
            "Heart Balloon Name Print", "Valentine Special Name Balloon"
        ]
    }
];

// Data for Events Part 2 (Baby, School, Festival)
const eventsPart2 = [
    {
        title: "👶 Baby & Family Functions",
        items: [
            "Baby Shower Name Balloon", "Naming Ceremony Balloon", "Welcome Baby Balloon",
            "New Born Name Balloon", "Mom To Be Balloon", "Dad To Be Balloon"
        ]
    },
    {
        title: "🏫 School / College / Office",
        items: [
            "School Event Name Balloon", "College Fest Balloon", "Farewell Name Balloon",
            "Welcome Function Balloon", "Teacher’s Day Balloon", "Annual Day Balloon",
            "Office Event Name Balloon", "Retirement Name Balloon"
        ]
    },
    {
        title: "🎉 Festival & Special Occasions",
        items: [
            "New Year Name Balloon", "Christmas Name Balloon", "Diwali Name Balloon",
            "Pongal / Harvest Event Balloon", "House Warming Name Balloon", "Opening Ceremony Balloon"
        ]
    }
];

const Page = React.forwardRef((props, ref) => {
    return (
        <div className="page" ref={ref}>
            <div className="page-content">
                <h2 className="page-header">{props.header}</h2>
                <div className="page-text">{props.children}</div>
                <div className="page-footer">{props.number}</div>
            </div>
        </div>
    );
});

// Helper to chunk the array into pages of N items
const chunkArray = (myArray, chunk_size) => {
    var index = 0;
    var arrayLength = myArray.length;
    var tempArray = [];

    for (index = 0; index < arrayLength; index += chunk_size) {
        let myChunk = myArray.slice(index, index + chunk_size);
        tempArray.push(myChunk);
    }

    return tempArray;
}

const ITEMS_PER_PAGE = 8;
const menuPages = chunkArray(regularFlavors, ITEMS_PER_PAGE);
const specialMenuPages = chunkArray(specialFlavors, ITEMS_PER_PAGE);
const beedaMenuPages = chunkArray(beedaFlavors, ITEMS_PER_PAGE);

// Import additional assets for Cover
import amulLogo from '../assets/amul_logo.png';
import svLogo from '../assets/logo.png'; // Assuming this is the main logo
import instaQr from '../assets/insta_qr.png';

const Cover = React.forwardRef((props, ref) => {
    return (
        // Using 'front-page' class to inherit FrontPage styling
        <div className="page front-page" ref={ref}>

            {/* Top Leaf Decoration */}
            <div className="top-floral-border">
                <span className="t-leaf">🌿</span>
                <span className="t-leaf">🌿</span>
                <span className="t-leaf">🌿</span>
                <span className="t-leaf">🌿</span>
            </div>

            {/* Amul Logo Top Left */}
            <div className="amul-corner">
                <img src={amulLogo} alt="Amul Logo" className="amul-logo" />
            </div>

            {/* Main Branding */}
            <div className="brand-container">
                <div className="brand-circle">
                    <img src={svLogo} alt="SV Logo" className="brand-logo-img" />
                </div>
                <div className="brand-title-row">
                    <h1 className="main-title-green">SV & CO</h1>
                </div>
                <h2 className="sub-title-brown" style={{ fontSize: '1.2rem', marginTop: '-5px' }}>SRI VAARI & CO EVENTS</h2>
            </div>
            {/* QR Code Left Corner */}
            <div style={{
                position: 'absolute',
                bottom: '124px',
                left: '10px',
                zIndex: 25,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
            }}>
                <img src={instaQr} alt="Instagram QR" style={{ width: '85px', height: '85px', objectFit: 'contain' }} />
            </div>

            {/* Footer Section */}
            <div className="footer-curved" style={{ height: '120px' }}>
                <div className="footer-content" style={{ paddingRight: '0', paddingLeft: '0', textAlign: 'center', width: '100%', transform: 'skewY(4deg)' }}>
                    <div className="footer-phone" style={{ justifyContent: 'center' }}>
                        <span className="phone-icon">📞</span>
                        <span>98943 14434 CONTACT US</span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'white', marginTop: '8px', lineHeight: '1.4' }}>
                        No:171/1, Jainagar 8th street,<br />
                        Kangeyam road, Tirupur 641606
                    </div>
                </div>
            </div>

        </div>
    );
});

function Book(props) {
    const handleDownload = () => {
        window.print();
    };

    // Responsive Logic
    const [bookDimensions, setBookDimensions] = React.useState({ width: 450, height: 700 });

    React.useEffect(() => {
        const handleResize = () => {
            const screenWidth = window.innerWidth;
            const screenHeight = window.innerHeight;

            // Mobile (Single Page) consideration usually handled by library if width is small enough
            // But we can enable explicitly explicit sizing

            if (screenWidth < 600) {
                // Mobile: Fit width with some padding, keep aspect ratio
                const newWidth = screenWidth - 20; // 10px padding each side
                const newHeight = (newWidth * 1.55); // Aspect ratio ~1.55
                // Cap height if it exceeds screen height
                setBookDimensions({
                    width: newWidth,
                    height: Math.min(newHeight, screenHeight - 40)
                });
            } else if (screenWidth < 1000) {
                // Tablet: Slightly smaller
                setBookDimensions({ width: 350, height: 550 });
            } else {
                // Desktop: Full Size
                setBookDimensions({ width: 450, height: 700 });
            }
        };

        handleResize(); // Initial call
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="book-container">
            {/* Download Button */}
            <button
                className="download-btn"
                onClick={handleDownload}
                title="Download/Print Book"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
            </button>

            <HTMLFlipBook
                width={bookDimensions.width}
                height={bookDimensions.height}
                size="fixed"
                showCover={true}
                mobileScrollSupport={true}
                className="flip-book"
            >
                <FrontPage />
                <SecondPage />

                {/* Dynamically Render Regular Menu Pages */}
                {menuPages.map((chunk, index) => (
                    <MenuPage
                        key={`regular-${index}`}
                        items={chunk}
                        pageTitle="Regular Flavours"
                        pageNumber={3 + index} // Starting from page 3
                    />
                ))}

                {/* Dynamically Render Special Menu Pages */}
                {specialMenuPages.map((chunk, index) => (
                    <MenuPage
                        key={`special-${index}`}
                        items={chunk}
                        pageTitle="Special Flavours"
                        pageNumber={3 + menuPages.length + index} // Continues after regular pages
                    />
                ))}

                {/* Dynamically Render Beeda Menu Pages */}
                {beedaMenuPages.map((chunk, index) => (
                    <MenuPage
                        key={`beeda-${index}`}
                        items={chunk}
                        pageTitle="Beeda"
                        pageNumber={3 + menuPages.length + specialMenuPages.length + index} // Continues after special pages
                        customIcons={[sweetPaanImg, firePaanImg, chocolatePaanImg, dryFruitPaanImg]}
                    />
                ))}

                {/* Fresh Drinks Page */}
                <JuicePage pageNumber={3 + menuPages.length + specialMenuPages.length + beedaMenuPages.length} />

                {/* Popcorn & Snack Page */}
                <PopcornPage pageNumber={3 + menuPages.length + specialMenuPages.length + beedaMenuPages.length + 1} />

                {/* Events & Services Page Part 1 */}
                <EventsPage
                    categories={eventsPart1}
                    pageTitle="Events Pt. 1"
                    pageNumber={3 + menuPages.length + specialMenuPages.length + beedaMenuPages.length + 2}
                    customImages={[colorfulBalloonsImg]}
                />

                {/* Events & Services Page Part 2 */}
                <EventsPage
                    categories={eventsPart2}
                    pageTitle="Events Pt. 2"
                    pageNumber={3 + menuPages.length + specialMenuPages.length + beedaMenuPages.length + 3}
                    customImages={[goldBalloonsImg]}
                />

                {/* Back Cover */}
                <Cover />
            </HTMLFlipBook>
        </div>
    );
}

export default Book;
