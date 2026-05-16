import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { logout, getCurrentUser } from '../services/authService';

const DashboardPage = () => {
    const navigate = useNavigate();
    const user = getCurrentUser();
    const userEmail = user ? (user.usuario?.email || user.user?.email || 'Usuario') : 'Usuario';
    const [activeTab, setActiveTab] = useState('inicio');

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const movimientos = [
        { tipo: 'entrada', desc: 'Transferencia recibida', fecha: '15 May 2026', monto: '+S/ 500.00' },
        { tipo: 'salida',  desc: 'Pago de servicio luz',  fecha: '14 May 2026', monto: '-S/ 75.00' },
        { tipo: 'salida',  desc: 'Compra supermercado',   fecha: '13 May 2026', monto: '-S/ 120.00' },
        { tipo: 'entrada', desc: 'Depósito en cuenta',    fecha: '10 May 2026', monto: '+S/ 1,000.00' },
        { tipo: 'salida',  desc: 'Pago de teléfono',      fecha: '09 May 2026', monto: '-S/ 45.00' },
    ];

    return (
        <div style={styles.root}>
            {/* SIDEBAR */}
            <aside style={styles.sidebar}>
                <div style={styles.sidebarBrand}>
                    <span style={{ fontSize: '1.8rem' }}>🏦</span>
                    <div>
                        <div style={styles.sidebarBrandName}>CajaPaita</div>
                        <div style={styles.sidebarBrandSub}>Portal bancario</div>
                    </div>
                </div>

                <nav style={styles.sidebarNav}>
                    {[
                        { id: 'inicio',        icon: '🏠', label: 'Inicio' },
                        { id: 'cuentas',       icon: '💳', label: 'Mis Cuentas' },
                        { id: 'transferencias',icon: '↔️',  label: 'Transferencias' },
                        { id: 'pagos',         icon: '💸', label: 'Pago de Servicios' },
                        { id: 'creditos',      icon: '📋', label: 'Mis Créditos' },
                        { id: 'simuladores',   icon: '🧮', label: 'Simuladores' },
                    ].map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            style={{
                                ...styles.sidebarItem,
                                ...(activeTab === item.id ? styles.sidebarItemActive : {})
                            }}
                        >
                            <span>{item.icon}</span>
                            <span>{item.label}</span>
                        </button>
                    ))}
                </nav>

                <button onClick={handleLogout} style={styles.logoutBtn}>
                    🚪 Cerrar Sesión
                </button>
            </aside>

            {/* MAIN */}
            <main style={styles.main}>
                {/* TOPBAR */}
                <div style={styles.topbar}>
                    <div>
                        <h2 style={styles.topbarTitle}>
                            {activeTab === 'inicio' ? 'Panel Principal' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                        </h2>
                        <p style={styles.topbarDate}>Viernes, 15 de Mayo de 2026</p>
                    </div>
                    <div style={styles.topbarUser}>
                        <div style={styles.userAvatar}>
                            {userEmail.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <div style={styles.userName}>Bienvenido</div>
                            <div style={styles.userEmailText}>{userEmail}</div>
                        </div>
                    </div>
                </div>

                {/* STATS CARDS */}
                <div style={styles.statsGrid}>
                    <div style={{ ...styles.statCard, background: 'linear-gradient(135deg, #c8191b, #e74c3c)' }}>
                        <div style={styles.statLabel}>Saldo Disponible</div>
                        <div style={styles.statValue}>S/ 2,450.00</div>
                        <div style={styles.statSub}>Cuenta Ahorros N° ****-4521</div>
                    </div>
                    <div style={{ ...styles.statCard, background: 'linear-gradient(135deg, #2d5a27, #4a7c3f)' }}>
                        <div style={styles.statLabel}>Saldo en CTS</div>
                        <div style={styles.statValue}>S/ 1,200.50</div>
                        <div style={styles.statSub}>Cuenta CTS N° ****-8834</div>
                    </div>
                    <div style={{ ...styles.statCard, background: 'linear-gradient(135deg, #1a1a2e, #2c3e50)' }}>
                        <div style={styles.statLabel}>Crédito Disponible</div>
                        <div style={styles.statValue}>S/ 5,000.00</div>
                        <div style={styles.statSub}>Línea de crédito activa</div>
                    </div>
                    <div style={{ ...styles.statCard, background: 'linear-gradient(135deg, #c87000, #e67e22)' }}>
                        <div style={styles.statLabel}>Próximo Pago</div>
                        <div style={styles.statValue}>S/ 345.00</div>
                        <div style={styles.statSub}>Vence: 30 May 2026</div>
                    </div>
                </div>

                {/* CONTENT GRID */}
                <div style={styles.contentGrid}>
                    {/* MOVIMIENTOS */}
                    <div style={styles.card}>
                        <div style={styles.cardHeader}>
                            <h3 style={styles.cardTitle}>📊 Últimos Movimientos</h3>
                            <a href="#" style={styles.cardLink}>Ver todos</a>
                        </div>
                        <div style={styles.movList}>
                            {movimientos.map((m, i) => (
                                <div key={i} style={styles.movItem}>
                                    <div style={{
                                        ...styles.movIcon,
                                        backgroundColor: m.tipo === 'entrada' ? '#e8f5e9' : '#fce4ec'
                                    }}>
                                        {m.tipo === 'entrada' ? '⬇️' : '⬆️'}
                                    </div>
                                    <div style={styles.movInfo}>
                                        <div style={styles.movDesc}>{m.desc}</div>
                                        <div style={styles.movDate}>{m.fecha}</div>
                                    </div>
                                    <div style={{
                                        ...styles.movMonto,
                                        color: m.tipo === 'entrada' ? '#27ae60' : '#c8191b'
                                    }}>
                                        {m.monto}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ACCIONES RAPIDAS */}
                    <div style={styles.card}>
                        <h3 style={styles.cardTitle}>⚡ Acciones Rápidas</h3>
                        <div style={styles.actionsGrid}>
                            {[
                                { icon: '↔️', label: 'Transferir' },
                                { icon: '💡', label: 'Pagar Luz' },
                                { icon: '📱', label: 'Recargar' },
                                { icon: '🏦', label: 'Mis Cuentas' },
                                { icon: '📄', label: 'Estado de Cuenta' },
                                { icon: '🧮', label: 'Simular Crédito' },
                            ].map(a => (
                                <button key={a.label} style={styles.actionBtn}>
                                    <span style={styles.actionIcon}>{a.icon}</span>
                                    <span style={styles.actionLabel}>{a.label}</span>
                                </button>
                            ))}
                        </div>

                        {/* IMAGEN REFERENCIAL */}
                        <div style={styles.promoCard}>
                            <img
                                src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&q=80"
                                alt="Promo"
                                style={styles.promoImg}
                            />
                            <div style={styles.promoOverlay}>
                                <div style={styles.promoBadge}>¡NUEVO!</div>
                                <div style={styles.promoText}>Solicita tu crédito<br/>en minutos</div>
                                <button style={styles.promoBtn}>Ver más</button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

const styles = {
    root: { display: 'flex', minHeight: '100vh', fontFamily: "'Segoe UI', sans-serif", backgroundColor: '#f0f2f5' },
    sidebar: {
        width: 240, backgroundColor: '#1a1a2e',
        display: 'flex', flexDirection: 'column', padding: '24px 0',
        position: 'fixed', height: '100vh', overflowY: 'auto'
    },
    sidebarBrand: { display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px 28px' },
    sidebarBrandName: { color: 'white', fontWeight: 800, fontSize: '1.1rem', lineHeight: 1 },
    sidebarBrandSub: { color: 'rgba(255,255,255,0.5)', fontSize: '0.7rem' },
    sidebarNav: { display: 'flex', flexDirection: 'column', flex: 1 },
    sidebarItem: {
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '13px 20px', background: 'none', border: 'none',
        color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem',
        cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s'
    },
    sidebarItemActive: {
        backgroundColor: '#c8191b', color: 'white',
        borderLeft: '4px solid #ff6b6b'
    },
    logoutBtn: {
        margin: '20px', padding: '11px',
        backgroundColor: 'rgba(200,25,27,0.15)',
        color: '#ff6b6b', border: '1px solid rgba(200,25,27,0.3)',
        borderRadius: 8, cursor: 'pointer', fontWeight: 700, fontSize: '0.88rem'
    },
    main: { marginLeft: 240, flex: 1, padding: '24px', minHeight: '100vh' },
    topbar: {
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 24, backgroundColor: 'white',
        padding: '16px 24px', borderRadius: 12,
        boxShadow: '0 2px 10px rgba(0,0,0,0.06)'
    },
    topbarTitle: { fontSize: '1.3rem', fontWeight: 800, color: '#1a1a2e', margin: 0 },
    topbarDate: { color: '#aaa', fontSize: '0.82rem', marginTop: 2 },
    topbarUser: { display: 'flex', alignItems: 'center', gap: 12 },
    userAvatar: {
        width: 40, height: 40, borderRadius: '50%',
        backgroundColor: '#c8191b', color: 'white',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 800, fontSize: '1.1rem'
    },
    userName: { fontWeight: 700, fontSize: '0.88rem', color: '#333' },
    userEmailText: { fontSize: '0.78rem', color: '#999' },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 },
    statCard: {
        borderRadius: 12, padding: '20px',
        color: 'white', boxShadow: '0 4px 20px rgba(0,0,0,0.12)'
    },
    statLabel: { fontSize: '0.78rem', opacity: 0.85, marginBottom: 8, fontWeight: 600 },
    statValue: { fontSize: '1.6rem', fontWeight: 900, marginBottom: 6 },
    statSub: { fontSize: '0.72rem', opacity: 0.75 },
    contentGrid: { display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20 },
    card: {
        backgroundColor: 'white', borderRadius: 12, padding: '24px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.06)'
    },
    cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    cardTitle: { fontSize: '1rem', fontWeight: 700, color: '#1a1a2e', margin: 0 },
    cardLink: { color: '#c8191b', fontSize: '0.82rem', fontWeight: 700, textDecoration: 'none' },
    movList: { display: 'flex', flexDirection: 'column', gap: 12 },
    movItem: { display: 'flex', alignItems: 'center', gap: 12 },
    movIcon: { width: 38, height: 38, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 },
    movInfo: { flex: 1 },
    movDesc: { fontSize: '0.88rem', fontWeight: 600, color: '#333' },
    movDate: { fontSize: '0.75rem', color: '#aaa' },
    movMonto: { fontSize: '0.95rem', fontWeight: 800 },
    actionsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 20 },
    actionBtn: {
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        gap: 6, padding: '14px 8px', backgroundColor: '#f8f9fa',
        border: 'none', borderRadius: 10, cursor: 'pointer',
        transition: 'background 0.2s, transform 0.2s'
    },
    actionIcon: { fontSize: '1.3rem' },
    actionLabel: { fontSize: '0.72rem', fontWeight: 700, color: '#444', textAlign: 'center' },
    promoCard: {
        position: 'relative', borderRadius: 10, overflow: 'hidden', height: 110
    },
    promoImg: { width: '100%', height: '100%', objectFit: 'cover' },
    promoOverlay: {
        position: 'absolute', inset: 0,
        background: 'linear-gradient(90deg, rgba(30,80,20,0.92) 40%, transparent)',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '0 16px', gap: 4
    },
    promoBadge: {
        backgroundColor: '#c8191b', color: 'white',
        display: 'inline-block', padding: '2px 8px',
        borderRadius: 4, fontSize: '0.68rem', fontWeight: 700, width: 'fit-content'
    },
    promoText: { color: 'white', fontWeight: 800, fontSize: '0.85rem', lineHeight: 1.3 },
    promoBtn: {
        backgroundColor: 'white', color: '#2d5a27',
        border: 'none', borderRadius: 4, padding: '4px 12px',
        fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', width: 'fit-content'
    }
};

export default DashboardPage;