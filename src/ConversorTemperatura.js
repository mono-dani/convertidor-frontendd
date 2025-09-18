import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function ConversorTemperatura() {
    const [valor, setValor] = useState('');
    const [unidadOrigen, setUnidadOrigen] = useState('celsius');
    const [unidadDestino, setUnidadDestino] = useState('fahrenheit');
    const [resultado, setResultado] = useState(null);

    const handleConvertir = async () => {
        try {
            // Se apunta directamente a la URL del backend local
            const response = await axios.post('http://localhost:3001/api/temperatura', {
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
            <h2>Conversor de Temperatura</h2>
            <input type="number" value={valor} onChange={(e) => setValor(e.target.value)} placeholder="Ingresa un valor" />
            <select value={unidadOrigen} onChange={(e) => setUnidadOrigen(e.target.value)}>
                <option value="celsius">Celsius</option>
                <option value="fahrenheit">Fahrenheit</option>
                <option value="kelvin">Kelvin</option>
            </select>
            <span> a </span>
            <select value={unidadDestino} onChange={(e) => setUnidadDestino(e.target.value)}>
                <option value="celsius">Celsius</option>
                <option value="fahrenheit">Fahrenheit</option>
                <option value="kelvin">Kelvin</option>
            </select>
            <button onClick={handleConvertir}>Convertir</button>
            {resultado !== null && <h3>Resultado: {typeof resultado === 'number' ? resultado.toFixed(2) : resultado}</h3>}
            <br/><br/>
            <Link to="/">← Volver</Link>
        </div>
    );
}

export default ConversorTemperatura;