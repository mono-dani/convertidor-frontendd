import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div>
            <h1>Mi Convertidor Mágico ✨</h1>
            <p>Selecciona una categoría para empezar a convertir.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '40px' }}>
                <Link to="/tiempo"><button>⏳ Tiempo</button></Link>
                <Link to="/peso"><button>⚖️ Peso</button></Link>
                <Link to="/temperatura"><button>🌡️ Temperatura</button></Link>
                <Link to="/dinero"><button>💰 Dinero</button></Link>
            </div>
        </div>
    );
}

export default Home;