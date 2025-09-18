import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import ConversorTiempo from './ConversorTiempo';
import ConversorPeso from './ConversorPeso';
import ConversorTemperatura from './ConversorTemperatura';
import ConversorDinero from './ConversorDinero';

function App() {
    return (
        <Router>
            <div style={{ textAlign: 'center', fontFamily: 'sans-serif', padding: '20px' }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/tiempo" element={<ConversorTiempo />} />
                    <Route path="/peso" element={<ConversorPeso />} />
                    <Route path="/temperatura" element={<ConversorTemperatura />} />
                    <Route path="/dinero" element={<ConversorDinero />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;