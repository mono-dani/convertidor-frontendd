import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function ConversorDinero() {
    const [valor, setValor] = useState('');
    const [unidadOrigen, setUnidadOrigen] = useState('dolar');
    const [unidadDestino, setUnidadDestino] = useState('peso_colombiano');
    const [resultado, setResultado] = useState(null);

    const handleConvertir = async () => {
        try {
            // Se apunta directamente a la URL del backend local
            const response = await axios.post('http://localhost:3001/api/dinero', {
                valor: parseFloat(valor),
                unidadOrigen,
                unidadDestino
            });
            setResultado(response.data.resultado);
        } catch (error) {
            console.error("Error al convertir:", error);
            setResultado('Error al conectar con el servidor.');
        }
    };

    return (
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <h2>Conversor de Dinero</h2>
            <input type="number" value={valor} onChange={(e) => setValor(e.target.value)} placeholder="Ingresa un valor" />
            <select value={unidadOrigen} onChange={(e) => setUnidadOrigen(e.target.value)}>
                <option value="dolar">Dólar</option>
                <option value="peso_colombiano">Peso Colombiano</option>
                <option value="franco_suizo">Franco Suizo</option>
            </select>
            <span> a </span>
            <select value={unidadDestino} onChange={(e) => setUnidadDestino(e.target.value)}>
                <option value="dolar">Dólar</option>
                <option value="peso_colombiano">Peso Colombiano</option>
                <option value="franco_suizo">Franco Suizo</option>
            </select>
            <button onClick={handleConvertir}>Convertir</button>
            {resultado !== null && <h3>Resultado: {typeof resultado === 'number' ? resultado.toFixed(2) : resultado}</h3>}
            <br/><br/>
            <Link to="/">← Volver</Link>
        </div>
    );
}

export default ConversorDinero;