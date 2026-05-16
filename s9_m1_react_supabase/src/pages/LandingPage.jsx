import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div style={styles.container}>
            {/* Barra superior con el nombre del banco */}
            <header style={styles.header}>
                <h1 style={styles.logo}>CMAC PAITA</h1>
            </header>
            
            {/* Contenido principal de bienvenida */}
            <main style={styles.main}>
                <h2 style={styles.title}>Bienvenido a tu Banca por Internet</h2>
                <p style={styles.subtitle}>
                    Accede a tus cuentas y realiza operaciones de forma segura y rápida.
                </p>
                
                {/* Este botón te llevará al formulario de Login en el Paso 6 */}
                <button 
                    onClick={() => navigate('/login')} 
                    style={styles.button}
                >
                    Ingresar al Portal
                </button>
            </main>

            <footer style={styles.footer}>
                <p>© 2026 CMAC Paita - Sistema de Gestión de Operaciones</p>
            </footer>
        </div>
    );
};

// Estilos rápidos para que se vea profesional
const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: '#f8f9fa',
        fontFamily: 'Arial, sans-serif'
    },
    header: {
        backgroundColor: '#e30613', // Rojo CMAC Paita
        padding: '20px',
        color: 'white',
        textAlign: 'center',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    },
    logo: {
        margin: 0,
        fontSize: '28px',
        letterSpacing: '1px'
    },
    main: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        textAlign: 'center'
    },
    title: {
        color: '#2c3e50',
        fontSize: '2.5rem',
        marginBottom: '15px'
    },
    subtitle: {
        color: '#7f8c8d',
        fontSize: '1.2rem',
        marginBottom: '40px',
        maxWidth: '600px'
    },
    button: {
        padding: '18px 50px',
        backgroundColor: '#e30613',
        color: 'white',
        border: 'none',
        borderRadius: '30px',
        fontSize: '1.1rem',
        fontWeight: 'bold',
        cursor: 'pointer',
        boxShadow: '0 4px 15px rgba(227, 6, 19, 0.3)',
        transition: 'transform 0.2s'
    },
    footer: {
        padding: '15px',
        textAlign: 'center',
        fontSize: '0.9rem',
        color: '#95a5a6',
        backgroundColor: '#fff'
    }
};

export default LandingPage;