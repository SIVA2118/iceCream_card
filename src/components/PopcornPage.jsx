import React from 'react';
import './PopcornPage.css';
import popcornImg from '../assets/popcorn_bucket.png';
import cottonCandyImg from '../assets/cotton_candy.png';

const PopcornPage = React.forwardRef((props, ref) => {
    return (
        <div className="page popcorn-page" ref={ref}>
            <div className="popcorn-header">
                <h1 className="snack-title">Snack Time!</h1>
            </div>

            <div className="snack-container">
                {/* Popcorn Card */}
                <div className="snack-card">
                    <div className="snack-image-wrapper">
                        <img src={popcornImg} alt="Popcorn" className="snack-img" />
                    </div>
                    <h2 className="card-title">Popcorn</h2>
                    <ul className="snack-list">
                        <li>Classic Popcorn</li>
                        <li>Salt Popcorn</li>
                        <li>Butter Popcorn</li>
                    </ul>
                </div>

                {/* Cotton Candy Card */}
                <div className="snack-card">
                    <div className="snack-image-wrapper">
                        <img src={cottonCandyImg} alt="Cotton Candy" className="snack-img" />
                    </div>
                    <h2 className="card-title">Cotton Candy</h2>
                    <ul className="snack-list">
                        <li>Pink Cotton Candy</li>
                        <li>White Cotton Candy</li>
                    </ul>
                </div>
            </div>

            <div className="page-number">{props.pageNumber}</div>
        </div>
    );
});

export default PopcornPage;
