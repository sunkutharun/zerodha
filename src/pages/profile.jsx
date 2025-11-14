import React from 'react';
import { Link } from 'react-router-dom';

function Profile() {
    return (

        <div style={{ padding: '20px', backgroundColor: 'f0fff0' }}>
            <h1>💼 My Profile</h1>



            <div style={{
                padding: '15px',
                border: '1px solid green',
                borderRadius: '8px',
                margin: '10px 0',
                backgroundColor: 'white'
            }}>
                <p>- User name: "Raj Trader"</p>
                <p>  - Email: "raj@email.com"</p>
                <p>  - Phone: "+91 98765 43210"</p>
            </div>

          
        </div>

    )
};
export default Profile;