import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/authService';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPass, setShowPass] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError('Correo o contraseña incorrectos. Inténtalo de nuevo.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.root}>
            {/* LEFT PANEL — imagen + branding */}
            <div style={styles.leftPanel}>
                <div style={styles.leftOverlay} />
                <img
                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80"
                    alt="Banca digital"
                    style={styles.bgImage}
                />
                <div style={styles.leftContent}>
                    <div style={styles.brandLogo}>
                        <span style={{ fontSize: '2.5rem' }}>🏦</span>
                        <div>
                            <div style={styles.brandName}>CajaPaita</div>
                            <div style={styles.brandSlogan}>Pasión por tu progreso</div>
                        </div>
                    </div>
                    <h2 style={styles.leftTitle}>Bienvenido a tu<br/>Banca por Internet</h2>
                    <p style={styles.leftSubtitle}>
                        Gestiona tus cuentas, realiza transferencias y accede a todos 
                        tus productos financieros desde cualquier lugar.
                    </p>
                    <div style={styles.featureList}>
                        {[
                            '✅  Transferencias inmediatas',
                            '✅  Consulta de saldo en tiempo real',
                            '✅  Pago de servicios',
                            '✅  100% seguro y confiable',
                        ].map(f => (
                            <div key={f} style={styles.featureItem}>{f}</div>
                        ))}
                    </div>
                    {/* Imágenes de referencia emprendedores */}
                    <div style={styles.refImages}>
                        <img src="https://images.unsplash.com/photo-1607863680198-23d4b2565df0?w=200&q=80" alt="ref1" style={styles.refImg} />
                        <img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=200&q=80" alt="ref2" style={styles.refImg} />
                        <img src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=200&q=80" alt="ref3" style={styles.refImg} />
                    </div>
                </div>
            </div>

            {/* RIGHT PANEL — formulario */}
            <div style={styles.rightPanel}>
                <button onClick={() => navigate('/')} style={styles.backBtn}>
                    ← Volver al inicio
                </button>

                <div style={styles.formCard}>
                    {/* Logo small en mobile */}
                    <div style={styles.formLogo}>
                        <span style={{ fontSize: '1.8rem' }}>🏦</span>
                        <span style={styles.formLogoText}>CajaPaita</span>
                    </div>

                    <h2 style={styles.formTitle}>Iniciar Sesión</h2>
                    <p style={styles.formSubtitle}>Ingresa tus credenciales para continuar</p>

                    {error && (
                        <div style={styles.errorBox}>
                            ⚠️ {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} style={styles.form}>
                        {/* EMAIL */}
                        <div style={styles.fieldGroup}>
                            <label style={styles.label}>Correo electrónico</label>
                            <div style={styles.inputWrap}>
                                <span style={styles.inputIcon}>✉️</span>
                                <input
                                    type="email"
                                    placeholder="usuario@correo.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    style={styles.input}
                                    required
                                />
                            </div>
                        </div>

                        {/* CONTRASEÑA */}
                        <div style={styles.fieldGroup}>
                            <label style={styles.label}>Contraseña</label>
                            <div style={styles.inputWrap}>
                                <span style={styles.inputIcon}>🔒</span>
                                <input
                                    type={showPass ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    style={{ ...styles.input, paddingRight: 48 }}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPass(!showPass)}
                                    style={styles.eyeBtn}
                                >
                                    {showPass ? '🙈' : '👁️'}
                                </button>
                            </div>
                        </div>

                        <div style={styles.forgotRow}>
                            <a href="#" style={styles.forgotLink}>¿Olvidaste tu contraseña?</a>
                        </div>

                        <button type="submit" disabled={loading} style={{
                            ...styles.submitBtn,
                            opacity: loading ? 0.7 : 1,
                            cursor: loading ? 'not-allowed' : 'pointer'
                        }}>
                            {loading ? (
                                <span>⏳ Verificando...</span>
                            ) : (
                                <span>🔐 Ingresar al Portal</span>
                            )}
                        </button>
                    </form>

                    <div style={styles.divider}>
                        <div style={styles.dividerLine} />
                        <span style={styles.dividerText}>¿Primera vez?</span>
                        <div style={styles.dividerLine} />
                    </div>

                    <button style={styles.registerBtn}>
                        Crear una cuenta nueva
                    </button>

                    <p style={styles.secureNote}>
                        🛡️ Conexión segura SSL · Tus datos están protegidos
                    </p>
                </div>

                <p style={styles.footerNote}>© 2026 CMAC Paita · Todos los derechos reservados</p>
            </div>
        </div>
    );
};

const styles = {
    root: {
        display: 'flex', minHeight: '100vh',
        fontFamily: "'Segoe UI', sans-serif"
    },
    // LEFT
    leftPanel: {
        flex: 1.1, position: 'relative',
        overflow: 'hidden', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        minHeight: '100vh'
    },
    bgImage: {
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        objectFit: 'cover', zIndex: 0
    },
    leftOverlay: {
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(30,80,20,0.92) 0%, rgba(60,120,40,0.85) 100%)',
        zIndex: 1
    },
    leftContent: {
        position: 'relative', zIndex: 2,
        color: 'white', padding: '40px',
        maxWidth: 480
    },
    brandLogo: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 },
    brandName: { fontSize: '1.8rem', fontWeight: 900, color: 'white', lineHeight: 1 },
    brandSlogan: { fontSize: '0.8rem', color: 'rgba(255,255,255,0.8)', fontStyle: 'italic' },
    leftTitle: {
        fontSize: '2.2rem', fontWeight: 900, lineHeight: 1.2,
        marginBottom: 16, color: 'white'
    },
    leftSubtitle: {
        color: 'rgba(255,255,255,0.85)', fontSize: '0.95rem',
        lineHeight: 1.7, marginBottom: 28
    },
    featureList: { display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 },
    featureItem: { color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem', fontWeight: 500 },
    refImages: { display: 'flex', gap: 10 },
    refImg: { width: 100, height: 70, objectFit: 'cover', borderRadius: 8, opacity: 0.85 },
    // RIGHT
    rightPanel: {
        flex: 1, backgroundColor: '#f8f9fa',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '40px 20px', position: 'relative'
    },
    backBtn: {
        position: 'absolute', top: 20, left: 20,
        backgroundColor: 'transparent', border: 'none',
        color: '#4a7c3f', fontWeight: 700, cursor: 'pointer',
        fontSize: '0.9rem'
    },
    formCard: {
        backgroundColor: 'white', borderRadius: 16,
        padding: '40px 36px', width: '100%',
        maxWidth: 420, boxShadow: '0 8px 40px rgba(0,0,0,0.12)'
    },
    formLogo: {
        display: 'flex', alignItems: 'center', gap: 8,
        marginBottom: 24, justifyContent: 'center'
    },
    formLogoText: { fontSize: '1.3rem', fontWeight: 800, color: '#c8191b' },
    formTitle: { fontSize: '1.6rem', fontWeight: 800, color: '#1a1a2e', marginBottom: 6, textAlign: 'center' },
    formSubtitle: { color: '#777', fontSize: '0.9rem', marginBottom: 24, textAlign: 'center' },
    errorBox: {
        backgroundColor: '#fff5f5', border: '1px solid #ffc5c5',
        borderRadius: 8, padding: '12px 16px',
        color: '#c0392b', fontSize: '0.88rem', marginBottom: 16
    },
    form: { display: 'flex', flexDirection: 'column', gap: 18 },
    fieldGroup: { display: 'flex', flexDirection: 'column', gap: 6 },
    label: { fontSize: '0.85rem', fontWeight: 600, color: '#333' },
    inputWrap: { position: 'relative', display: 'flex', alignItems: 'center' },
    inputIcon: { position: 'absolute', left: 12, fontSize: '1rem', zIndex: 1 },
    input: {
        width: '100%', padding: '13px 12px 13px 40px',
        border: '2px solid #e0e0e0', borderRadius: 8,
        fontSize: '0.95rem', outline: 'none',
        transition: 'border-color 0.2s', boxSizing: 'border-box',
    },
    eyeBtn: {
        position: 'absolute', right: 12, background: 'none',
        border: 'none', cursor: 'pointer', fontSize: '1rem'
    },
    forgotRow: { textAlign: 'right', marginTop: -8 },
    forgotLink: { color: '#4a7c3f', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'none' },
    submitBtn: {
        padding: '14px', backgroundColor: '#c8191b',
        color: 'white', border: 'none', borderRadius: 8,
        fontSize: '1rem', fontWeight: 700, cursor: 'pointer',
        boxShadow: '0 4px 20px rgba(200,25,27,0.35)',
        transition: 'transform 0.15s, opacity 0.2s'
    },
    divider: { display: 'flex', alignItems: 'center', gap: 10, margin: '20px 0' },
    dividerLine: { flex: 1, height: 1, backgroundColor: '#e0e0e0' },
    dividerText: { color: '#aaa', fontSize: '0.8rem', whiteSpace: 'nowrap' },
    registerBtn: {
        width: '100%', padding: '13px',
        backgroundColor: 'transparent', color: '#4a7c3f',
        border: '2px solid #4a7c3f', borderRadius: 8,
        fontSize: '0.95rem', fontWeight: 700, cursor: 'pointer',
        transition: 'background 0.2s'
    },
    secureNote: { textAlign: 'center', fontSize: '0.76rem', color: '#aaa', marginTop: 20 },
    footerNote: { marginTop: 24, fontSize: '0.76rem', color: '#aaa', textAlign: 'center' }
};

export default LoginPage;