import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div style={styles.root}>
            {/* TOP BAR */}
            <div style={styles.topBar}>
                <span>💱 Tipo de Cambio: <strong>Compra S/ 3.70</strong> · <strong>Venta S/ 3.75</strong></span>
                <span>📞 Línea de atención: <strong>(073) 258780</strong></span>
            </div>

            {/* NAVBAR */}
            <header style={{ ...styles.navbar, boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.15)' : 'none' }}>
                <div style={styles.navLeft}>
                    <div style={styles.logoBox}>
                        <span style={styles.logoIcon}>🏦</span>
                        <div>
                            <div style={styles.logoName}>CajaPaita</div>
                            <div style={styles.logoSlogan}>Pasión por tu progreso</div>
                        </div>
                    </div>
                </div>
                <nav style={styles.navLinks}>
                    {['Nosotros','Productos','Agencias','Simuladores'].map(item => (
                        <a key={item} href="#" style={styles.navLink}>{item}</a>
                    ))}
                </nav>
                <button onClick={() => navigate('/login')} style={styles.navBtn}>
                    🔐 Operaciones en Línea
                </button>
            </header>

            {/* GREEN NAV BAR */}
            <div style={styles.greenBar}>
                {['Nosotros','Productos y Servicios','Agencias','Transparencia','Simuladores','¡SOLICITA TU CRÉDITO!','Sostenibilidad'].map(item => (
                    <a key={item} href="#" style={styles.greenBarLink}>{item}</a>
                ))}
            </div>

            {/* HERO BANNER */}
            <section style={styles.hero}>
                <div style={styles.heroOverlay} />
                <div style={styles.heroContent}>
                    <div style={styles.heroBadge}>✨ Nuevo</div>
                    <h1 style={styles.heroTitle}>¡ACCEDE A TU<br/>BANCA EN LÍNEA!</h1>
                    <p style={styles.heroSubtitle}>
                        Realiza tus operaciones desde cualquier lugar,<br/>de forma segura y rápida.
                    </p>
                    <div style={styles.heroBtns}>
                        <button onClick={() => navigate('/login')} style={styles.heroBtn}>
                            Ingresar ahora →
                        </button>
                        <button style={styles.heroBtnOutline}>Ver servicios</button>
                    </div>
                </div>
                {/* Imagen central grande */}
                <div style={styles.heroCenterCol}>
                    <img
                        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700&q=80"
                        alt="Banca digital"
                        style={styles.heroCenterImg}
                    />
                </div>
                {/* Columna derecha: 2 imágenes apiladas */}
                <div style={styles.heroRightCol}>
                    <img
                        src="https://images.unsplash.com/photo-1607863680198-23d4b2565df0?w=300&q=80"
                        alt="Emprendedores"
                        style={styles.heroImgSmall}
                    />
                    <img
                        src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=300&q=80"
                        alt="Ahorro"
                        style={styles.heroImgSmall}
                    />
                </div>
            </section>

            {/* QUICK ACCESS ICONS */}
            <section style={styles.quickSection}>
                {[
                    {
                        label:'Solicita un Crédito',
                        svg: <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" width="28" height="28"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                    },
                    {
                        label:'Productos de Crédito',
                        svg: <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" width="28" height="28"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                    },
                    {
                        label:'Productos de Ahorro',
                        svg: <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" width="28" height="28"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    },
                    {
                        label:'Seguros',
                        svg: <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" width="28" height="28"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    },
                    {
                        label:'Servicios',
                        svg: <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" width="28" height="28"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                    },
                    {
                        label:'Capacítate con nosotros',
                        svg: <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" width="28" height="28"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                    },
                ].map(({ svg, label }) => (
                    <div key={label} style={styles.quickItem}>
                        <div style={styles.quickIcon}>{svg}</div>
                        <span style={styles.quickLabel}>{label}</span>
                    </div>
                ))}
            </section>

            {/* NOTICIAS */}
            <section style={styles.newsSection}>
                <h2 style={styles.sectionTitle}>Noticias</h2>
                <div style={styles.newsGrid}>
                    {[
                        {
                            img:'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&q=80',
                            date:'04 FEB', title:'Alcanzando Metas',
                            desc:'Hemos alcanzado nuevos récords de colocaciones este trimestre, apoyando a miles de emprendedores.'
                        },
                        {
                            img:'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=80',
                            date:'12 ABR', title:'Caja Paita mejora calificación de riesgos',
                            desc:'Han sido diversos factores que han contribuido a que Caja Paita mejore su calificación en los últimos dos años.'
                        },
                        {
                            img:'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&q=80',
                            date:'20 MAY', title:'Nuevos simuladores disponibles',
                            desc:'Ahora puedes simular tu crédito en línea de manera más rápida y precisa desde nuestra plataforma.'
                        },
                    ].map(n => (
                        <div key={n.title} style={styles.newsCard}>
                            <div style={styles.newsImgWrap}>
                                <img src={n.img} alt={n.title} style={styles.newsImg} />
                                <div style={styles.newsBadge}>{n.date}</div>
                            </div>
                            <div style={styles.newsBody}>
                                <h3 style={styles.newsTitle}>{n.title}</h3>
                                <p style={styles.newsDesc}>{n.desc}</p>
                                <a href="#" style={styles.newsLink}>Leer Más ›</a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* FOOTER */}
            <footer style={styles.footer}>
                <div style={styles.footerTop}>
                    <div>
                        <div style={styles.footerLogo}>🏦 CajaPaita</div>
                        <p style={styles.footerText}>Pasión por tu progreso</p>
                    </div>
                    <div style={styles.footerLinks}>
                        {['Sobre nosotros','Productos','Agencias','Contacto','Transparencia'].map(l=>(
                            <a key={l} href="#" style={styles.footerLink}>{l}</a>
                        ))}
                    </div>
                </div>
                <div style={styles.footerBottom}>
                    <p>© 2026 CMAC Paita · Sistema de Gestión de Operaciones · Todos los derechos reservados</p>
                </div>
            </footer>
        </div>
    );
};

const styles = {
    root: { fontFamily: "'Segoe UI', sans-serif", backgroundColor: '#f5f5f5', overflowX: 'hidden' },
    topBar: {
        backgroundColor: '#333', color: '#ccc', fontSize: '0.78rem',
        display: 'flex', justifyContent: 'space-between',
        padding: '6px 40px'
    },
    navbar: {
        backgroundColor: '#fff', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', padding: '12px 40px',
        position: 'sticky', top: 0, zIndex: 100, transition: 'box-shadow 0.3s'
    },
    navLeft: { display: 'flex', alignItems: 'center', gap: 10 },
    logoBox: { display: 'flex', alignItems: 'center', gap: 10 },
    logoIcon: { fontSize: '2rem' },
    logoName: { fontSize: '1.4rem', fontWeight: 800, color: '#c8191b', lineHeight: 1 },
    logoSlogan: { fontSize: '0.65rem', color: '#4a7c3f', fontStyle: 'italic' },
    navLinks: { display: 'flex', gap: 24 },
    navLink: { color: '#333', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 },
    navBtn: {
        padding: '10px 20px', backgroundColor: '#4a7c3f', color: 'white',
        border: 'none', borderRadius: '6px', fontWeight: 700,
        cursor: 'pointer', fontSize: '0.9rem'
    },
    greenBar: {
        backgroundColor: '#4a7c3f', display: 'flex', justifyContent: 'center',
        gap: 0, flexWrap: 'wrap'
    },
    greenBarLink: {
        color: 'white', textDecoration: 'none', padding: '10px 16px',
        fontSize: '0.82rem', fontWeight: 600,
        borderRight: '1px solid rgba(255,255,255,0.2)',
        transition: 'background 0.2s',
    },
    hero: {
        minHeight: '420px', backgroundColor: '#2d5a27',
        display: 'flex', alignItems: 'center',
        padding: '40px 40px 40px 40px', gap: 32,
        position: 'relative', overflow: 'hidden'
    },
    heroOverlay: {
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, #2d5a27 40%, #4a7c3f 100%)',
        zIndex: 0
    },
    heroContent: { flex: '0 0 340px', zIndex: 1, color: 'white' },
    heroBadge: {
        display: 'inline-block', backgroundColor: '#c8191b',
        color: 'white', padding: '4px 14px', borderRadius: '20px',
        fontSize: '0.8rem', fontWeight: 700, marginBottom: 16
    },
    heroTitle: {
        fontSize: '2.8rem', fontWeight: 900, lineHeight: 1.1,
        marginBottom: 16, textShadow: '0 2px 10px rgba(0,0,0,0.3)'
    },
    heroSubtitle: { fontSize: '1.1rem', opacity: 0.9, marginBottom: 32, lineHeight: 1.6 },
    heroBtns: { display: 'flex', gap: 16, flexWrap: 'wrap' },
    heroBtn: {
        padding: '14px 32px', backgroundColor: '#c8191b', color: 'white',
        border: 'none', borderRadius: '30px', fontWeight: 700,
        fontSize: '1rem', cursor: 'pointer',
        boxShadow: '0 4px 20px rgba(200,25,27,0.5)',
        transition: 'transform 0.2s'
    },
    heroBtnOutline: {
        padding: '14px 32px', backgroundColor: 'transparent',
        color: 'white', border: '2px solid white',
        borderRadius: '30px', fontWeight: 700, fontSize: '1rem', cursor: 'pointer'
    },
    heroCenterCol: {
        flex: 1, zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center'
    },
    heroCenterImg: {
        width: '100%', maxWidth: 520, height: 300, objectFit: 'cover',
        borderRadius: 14, boxShadow: '0 10px 40px rgba(0,0,0,0.4)'
    },
    heroRightCol: {
        flex: '0 0 180px', zIndex: 1, display: 'flex',
        flexDirection: 'column', gap: 10
    },
    heroImgSmall: {
        width: '100%', height: 135, objectFit: 'cover',
        borderRadius: 10, boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
    },
    quickSection: {
        backgroundColor: '#fff', display: 'flex',
        justifyContent: 'center', gap: 40, padding: '30px 40px',
        boxShadow: '0 2px 15px rgba(0,0,0,0.08)', flexWrap: 'wrap'
    },
    quickItem: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, cursor: 'pointer' },
    quickIcon: {
        width: 64, height: 64, borderRadius: '50%',
        backgroundColor: '#c8191b', display: 'flex',
        alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem',
        boxShadow: '0 4px 15px rgba(200,25,27,0.3)',
        transition: 'transform 0.2s'
    },
    quickLabel: { fontSize: '0.78rem', color: '#c8191b', fontWeight: 700, textAlign: 'center', maxWidth: 90 },
    newsSection: { padding: '60px 40px', maxWidth: 1200, margin: '0 auto' },
    sectionTitle: { fontSize: '2rem', fontWeight: 800, textAlign: 'center', marginBottom: 40, color: '#2c3e50' },
    newsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 },
    newsCard: {
        backgroundColor: 'white', borderRadius: 12,
        overflow: 'hidden', boxShadow: '0 2px 15px rgba(0,0,0,0.08)',
        transition: 'transform 0.2s, box-shadow 0.2s'
    },
    newsImgWrap: { position: 'relative' },
    newsImg: { width: '100%', height: 180, objectFit: 'cover' },
    newsBadge: {
        position: 'absolute', top: 12, right: 12,
        backgroundColor: '#c8191b', color: 'white',
        padding: '4px 10px', borderRadius: 6,
        fontSize: '0.75rem', fontWeight: 700
    },
    newsBody: { padding: 20 },
    newsTitle: { fontWeight: 700, fontSize: '1rem', marginBottom: 8, color: '#2c3e50' },
    newsDesc: { fontSize: '0.87rem', color: '#666', lineHeight: 1.5, marginBottom: 12 },
    newsLink: { color: '#c8191b', fontWeight: 700, fontSize: '0.85rem', textDecoration: 'none' },
    footer: { backgroundColor: '#1a1a2e', color: '#ccc', marginTop: 40 },
    footerTop: { display: 'flex', justifyContent: 'space-between', padding: '40px', flexWrap: 'wrap', gap: 20 },
    footerLogo: { fontSize: '1.5rem', fontWeight: 800, color: 'white', marginBottom: 6 },
    footerText: { fontSize: '0.85rem', color: '#aaa' },
    footerLinks: { display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' },
    footerLink: { color: '#aaa', textDecoration: 'none', fontSize: '0.85rem' },
    footerBottom: {
        borderTop: '1px solid #333', padding: '16px 40px',
        textAlign: 'center', fontSize: '0.78rem', color: '#666'
    }
};

export default LandingPage;