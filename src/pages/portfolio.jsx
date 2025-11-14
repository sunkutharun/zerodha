import React from 'react';
import { Link } from 'react-router-dom';

function Portfolio() {
    return (
        <div className='portfolio' >
            <h1>💼 My Portfolio</h1>
            <p>Your stock holdings</p>
            <div className='stock'>
                <h3>📈 Reliance Industries</h3>
                <p>Quantity: 10 shares</p>
                <p>Current Value: ₹26,500</p>
                <p style={{color: 'green'}}>Profit: +₹1,500 ✅</p>
            </div>
            <div className='stock'>
                <h3>💻 TCS</h3>
                <p>Quantity: 5 shares</p>
                <p>Current Value: ₹17,250</p>
                <p style={{color: 'green'}}>Profit: +₹1,250 ✅</p>
            </div>

        </div>
    );
}

export default Portfolio;