import React from 'react';
import { useNavigate } from 'react-router-dom';
import { logout, getCurrentUser } from '../services/authService';

const DashboardPage = () => {
    const navigate = useNavigate();
    const user = getCurrentUser(); // Obtenemos los datos del usuario logueado

    const handleLogout = () => {
        logout(); // Limpiamos el localStorage
        navigate('/'); // Volvemos a la landing
    };

    return (
        <div style={styles.container}>
            <nav style={styles.navbar}>
                <h1 style={styles.logo}>Portal Bancario CMAC Paita</h1>
                <button onClick={handleLogout} style={styles.logoutBtn}>Cerrar Sesión</button>
            </nav>

            <main style={styles.content}>
                <div style={styles.welcomeCard}>
                    <h2>Bienvenido de nuevo</h2>
                    {/* Mostramos el correo del usuario si existe */}
                    <p style={styles.userEmail}>{user ? (user.usuario?.email || user.user?.email || 'Usuario') : 'Usuario'}</p>
                    <hr />
                    <div style={styles.infoGrid}>
                        <div style={styles.infoBox}>
                            <h3>Saldo Disponible</h3>
                            <p style={styles.balance}>S/ 2,450.00</p>
                        </div>
                        <div style={styles.infoBox}>
                            <h3>Últimos Movimientos</h3>
                            <p>Transferencia recibida: +S/ 100.00</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

const styles = {
    container: { backgroundColor: '#f0f2f5', minHeight: '100vh' },
    navbar: {
        backgroundColor: '#2c3e50',
        padding: '15px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: 'white'
    },
    logo: { fontSize: '1.2rem', margin: 0 },
    logoutBtn: {
        padding: '8px 15px',
        backgroundColor: '#e30613',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
    },
    content: { padding: '40px', display: 'flex', justifyContent: 'center' },
    welcomeCard: {
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '600px'
    },
    userEmail: { color: '#666', fontSize: '1.1rem' },
    infoGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' },
    infoBox: { padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px' },
    balance: { fontSize: '1.5rem', fontWeight: 'bold', color: '#27ae60' }
};

export default DashboardPage;