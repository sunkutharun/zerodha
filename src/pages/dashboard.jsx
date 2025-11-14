import React from 'react';
import { Link } from 'react-router-dom';

function Dashboard() {
    return (
        <div style={{padding: '20px', backgroundColor: 'e8f4fd'}}>
            <h1>📊 Dashboard</h1>
            <p>Welcome to your trading account!</p>
            
            <div style={{
                padding: '20px', 
                border: '2px solid blue', 
                borderRadius: '10px',
                margin: '20px 0'
            }}>
                <h2>💰 Your Balance</h2>
                <p style={{fontSize: '30px', color: 'green'}}>₹1,50,000</p>
            </div>
            
           
        </div>
    );
}

export default Dashboard;
