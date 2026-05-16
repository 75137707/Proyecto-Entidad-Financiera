import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/authService';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            // Si el login es exitoso, nos manda al Dashboard (Paso 7)
            navigate('/dashboard');
        } catch (err) {
            setError('Correo o contraseña incorrectos');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Banca por Internet</h2>
                <p style={styles.subtitle}>Inicia sesión para continuar</p>
                
                {error && <p style={styles.error}>{error}</p>}

                <form onSubmit={handleLogin} style={styles.form}>
                    <input
                        type="email"
                        placeholder="Correo electrónico"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={styles.input}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={styles.input}
                        required
                    />
                    <button type="submit" style={styles.button}>
                        Ingresar
                    </button>
                </form>
                
                <button 
                    onClick={() => navigate('/')} 
                    style={styles.backButton}
                >
                    Volver al inicio
                </button>
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#e30613' // Rojo institucional
    },
    card: {
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '10px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
        width: '100%',
        maxWidth: '400px',
        textAlign: 'center'
    },
    title: { color: '#2c3e50', marginBottom: '10px' },
    subtitle: { color: '#7f8c8d', marginBottom: '20px' },
    form: { display: 'flex', flexDirection: 'column', gap: '15px' },
    input: {
        padding: '12px',
        borderRadius: '5px',
        border: '1px solid #ddd',
        fontSize: '1rem'
    },
    button: {
        padding: '12px',
        backgroundColor: '#e30613',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        fontSize: '1rem',
        cursor: 'pointer',
        fontWeight: 'bold'
    },
    error: { color: 'red', fontSize: '0.9rem', marginBottom: '10px' },
    backButton: {
        marginTop: '20px',
        backgroundColor: 'transparent',
        border: 'none',
        color: '#7f8c8d',
        cursor: 'pointer',
        textDecoration: 'underline'
    }
};

export default LoginPage;