import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function ConversorTiempo() {
    const [valor, setValor] = useState('');
    const [unidadOrigen, setUnidadOrigen] = useState('horas');
    const [unidadDestino, setUnidadDestino] = useState('minutos');
    const [resultado, setResultado] = useState(null);

    const handleConvertir = async () => {
        try {
            const response = await axios.post('http://localhost:3001/api/tiempo', {
                valor: parseFloat(valor),
                unidadOrigen,
                unidadDestino
            });
            setResultado(response.data.resultado);
        } catch (error) {
            console.error("Error al convertir:", error);
        }
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>Conversor de Tiempo</h2>
            <input type="number" value={valor} onChange={(e) => setValor(e.target.value)} placeholder="Ingresa un valor" />
            <select value={unidadOrigen} onChange={(e) => setUnidadOrigen(e.target.value)}>
                <option value="horas">Horas</option>
                <option value="minutos">Minutos</option>
                <option value="segundos">Segundos</option>
            </select>
            <span> a </span>
            <select value={unidadDestino} onChange={(e) => setUnidadDestino(e.target.value)}>
                <option value="horas">Horas</option>
                <option value="minutos">Minutos</option>
                <option value="segundos">Segundos</option>
            </select>
            <button onClick={handleConvertir}>Convertir</button>
            {resultado !== null && <h3>Resultado: {resultado.toFixed(2)}</h3>}
            <br/><br/>
            <Link to="/">Volver al Inicio</Link>
        </div>
    );
}
export default ConversorTiempo;