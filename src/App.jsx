import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/dashboard';
import Portfolio from './pages/portfolio';
import Orders from './pages/orders';
import Profile from './pages/profile';
import Nav from './pages/Nav';
import './App.css'

function App() {
    return (
        <div>
            <h1 style={{
                textAlign: 'center',
                backgroundColor: 'blue',
                color: 'white',
                padding: '20px',
                margin: '0'
            }}>
                🏦 Mini Zerodha Trading App
            </h1>
            <Nav/>
            
          
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/portfolio" element={<Portfolio />} />
                    <Route path="/orders" element={<Orders />} />
                     <Route path="/Profile" element={<Profile />} />
                </Routes>
            
        </div>
    );
}

export default App;