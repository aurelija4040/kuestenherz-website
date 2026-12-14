/* --- DESIGN SYSTEM --- */
:root {
    --primary-dark: #0A2540;
    --primary-light: #0066CC;
    --accent-green: #2E8B57;
    --accent-gold: #FFB800;
    --bg-light: #F4F7F9;
    --white: #FFFFFF;
    --text-main: #333333;
    --text-muted: #666666;
    --shadow-sm: 0 4px 6px rgba(0,0,0,0.05);
    --shadow-lg: 0 15px 35px rgba(0,0,0,0.1);
    --radius: 16px;
    --transition: all 0.3s ease;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Inter', sans-serif;
    scroll-behavior: smooth;
}

body {
    background-color: var(--bg-light);
    color: var(--text-main);
    line-height: 1.6;
    overflow-x: hidden;
}

/* --- NAVIGATION --- */
nav {
    position: fixed;
    top: 0;
    width: 100%;
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(10px);
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 5%;
    box-shadow: var(--shadow-sm);
    z-index: 1000;
}

.nav-logo {
    display: flex;
    align-items: center;
    gap: 15px;
}

.nav-logo img { height: 55px; }

.nav-logo span {
    font-family: 'Playfair Display', serif;
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--primary-dark);
}

.nav-links { display: flex; gap: 25px; }

.nav-links a {
    text-decoration: none;
    color: var(--primary-dark);
    font-weight: 600;
    font-size: 0.95rem;
    transition: var(--transition);
}

.nav-links a:hover { color: var(--primary-light); }

.btn-nav {
    background: var(--primary-light);
    color: var(--white) !important;
    padding: 10px 24px;
    border-radius: 50px;
}

/* --- HERO SECTION --- */
header {
    height: 100vh;
    background: linear-gradient(rgba(10, 37, 64, 0.7), rgba(10, 37, 64, 0.85)), url('bg.jpg') center/cover no-repeat;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 0 20px;
    color: var(--white);
}

.hero-content { max-width: 900px; animation: fadeIn 1.2s ease-out; }
.hero-content h1 {
    font-family: 'Playfair Display', serif;
    font-size: 3.5rem;
    margin-bottom: 20px;
}

.hero-content p { font-size: 1.2rem; font-weight: 300; margin-bottom: 40px; color: #E2E8F0; }
.highlight { color: var(--accent-gold); font-weight: 600; }

.btn-primary {
    background: var(--accent-green);
    color: var(--white);
    padding: 15px 40px;
    border-radius: 50px;
    text-decoration: none;
    font-weight: 600;
    font-size: 1.1rem;
    transition: var(--transition);
    display: inline-block;
}

.btn-primary:hover { background: #1B5E20; transform: translateY(-3px); }

/* --- ABOUT SECTION --- */
.about-section {
    padding: 100px 5%;
    background: var(--white);
    display: flex;
    align-items: center;
    gap: 50px;
    max-width: 1200px;
    margin: 0 auto;
}

.about-text { flex: 1; }
.about-text h2 { font-family: 'Playfair Display', serif; color: var(--primary-dark); font-size: 2.5rem; margin-bottom: 20px; }
.about-text p { margin-bottom: 15px; color: var(--text-muted); font-size: 1.05rem; }

.about-image { flex: 1; }
.about-image img { width: 100%; border-radius: var(--radius); box-shadow: var(--shadow-lg); }

/* --- SERVICES SECTION --- */
.services-section { padding: 100px 5%; max-width: 1200px; margin: 0 auto; }
.section-header { text-align: center; margin-bottom: 50px; }
.section-header h2 { font-family: 'Playfair Display', serif; color: var(--primary-dark); font-size: 2.5rem; }
.section-header p { color: var(--text-muted); font-size: 1.1rem; }

/* Tab Controls */
.tab-controls { display: flex; justify-content: center; gap: 15px; margin-bottom: 40px; flex-wrap: wrap; }
.tab-btn {
    padding: 15px 30px;
    border: none;
    background: var(--white);
    color: var(--primary-dark);
    font-size: 1rem;
    font-weight: 600;
    border-radius: 50px;
    cursor: pointer;
    box-shadow: var(--shadow-sm);
    transition: var(--transition);
}

.tab-btn.active { background: var(--primary-dark); color: var(--white); box-shadow: var(--shadow-lg); }

/* Tab Content */
.tab-content {
    display: none;
    background: var(--white);
    padding: 50px;
    border-radius: var(--radius);
    box-shadow: var(--shadow-lg);
    animation: slideUp 0.5s ease-out;
}

.tab-content.active { display: block; }

.service-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
.service-info h3 { font-size: 1.8rem; color: var(--primary-dark); margin-bottom: 15px; }
.service-info ul { list-style: none; }
.service-info ul li {
    padding: 10px 0;
    border-bottom: 1px solid #eee;
    display: flex;
    align-items: center;
    gap: 10px;
}

.service-info ul li::before { content: '✓'; color: var(--accent-green); font-weight: bold; font-size: 1.2rem; }

/* --- SERVICE HIGHLIGHT (Zuverlässig & Professionell) --- */
.service-highlight {
    font-family: 'Playfair Display', serif;
    color: var(--white);
    font-size: 1.2rem;
    background: linear-gradient(rgba(10, 37, 64, 0.7), rgba(10, 37, 64, 0.85)), url('bg1.jpg.jpeg') center/cover no-repeat;
    padding: 30px;
    border-radius: var(--radius);
    border: 2px solid var(--white);
    border-left: 5px solid var(--primary-light);
    display: flex;
    flex-direction: column;
    justify-content: center;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

.service-highlight h4 {
    color: var(--accent-gold);
    font-size: 1.4rem;
    margin-bottom: 10px;
}

/* --- SERVICE HIGHLIGHT PFLEGE (Seniorenhilfe) --- */
.service-highlight.pflege {
    font-family: 'Playfair Display', serif;
    color: var(--white);
    font-size: 1.2rem;
    background: linear-gradient(rgba(10, 37, 64, 0.7), rgba(10, 37, 64, 0.85)), url('bg2.jpg.jpeg') center/cover no-repeat;
    border: 2px solid var(--white);
    border-left: 5px solid var(--accent-gold);
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

/* --- ENQUIRY & FORM --- */
.enquiry-section { padding: 100px 5%; background: var(--primary-dark); color: var(--white); }
.enquiry-container { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 60px; }

.contact-info h2 { font-family: 'Playfair Display', serif; font-size: 2.5rem; margin-bottom: 20px; }
.contact-info p { color: #B0C4DE; margin-bottom: 30px; font-size: 1.1rem; }

.info-block { margin-bottom: 25px; display: flex; align-items: flex-start; gap: 15px; }
.info-icon { font-size: 1.5rem; background: rgba(255,255,255,0.1); padding: 10px; border-radius: 50%; }
.info-text h4 { font-size: 1.1rem; margin-bottom: 5px; }
.info-text p { margin-bottom: 0; color: #E2E8F0; }

.form-card { background: var(--white); padding: 40px; border-radius: var(--radius); color: var(--text-main); box-shadow: var(--shadow-lg); }
.form-card h3 { margin-bottom: 25px; color: var(--primary-dark); font-size: 1.5rem; }
.form-group { margin-bottom: 20px; }
.form-group label { display: block; margin-bottom: 8px; font-weight: 600; font-size: 0.9rem; color: var(--primary-dark); }
.form-group input, .form-group select, .form-group textarea {
    width: 100%; padding: 12px 15px; border: 1px solid #ccc; border-radius: 8px; font-size: 1rem; transition: var(--transition);
}
.form-group input:focus, .form-group select:focus, .form-group textarea:focus {
    outline: none; border-color: var(--primary-light); box-shadow: 0 0 0 3px rgba(0,102,204,0.1);
}

.btn-submit {
    width: 100%; padding: 15px; background: var(--accent-green); color: var(--white);
    border: none; border-radius: 8px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: var(--transition);
}
.btn-submit:hover { background: #1B5E20; transform: translateY(-2px); }
.btn-submit:disabled { background: #ccc; cursor: not-allowed; }

/* --- MULTI-SELECT CHECKBOX CARDS --- */
.checkbox-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 10px;
}

.checkbox-card {
    display: flex;
    align-items: center;
    padding: 12px 15px;
    background: #f8f9fa;
    border: 2px solid #e9ecef;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
    font-size: 0.9rem;
    color: var(--text-main);
}

.checkbox-card input { display: none; }

.checkbox-card:has(input:checked) {
    background: #E3F2FD;
    border-color: var(--primary-light);
    color: var(--primary-dark);
    font-weight: 600;
    box-shadow: 0 4px 6px rgba(0,102,204,0.1);
}

.checkbox-card:hover { border-color: #ccc; }

.success-msg {
    display: none;
    background: #E8F5E9;
    color: #1B5E20;
    padding: 20px;
    border-radius: 8px;
    text-align: center;
    margin-top: 20px;
    font-weight: 600;
    animation: fadeIn 0.5s;
}

/* --- LEGAL OVERLAY (Impressum / Datenschutz) --- */
.legal-overlay {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(6, 24, 41, 0.96);
    z-index: 2000;
    overflow-y: auto;
    padding: 60px 20px;
}

.legal-overlay.open {
    display: block;
    animation: fadeIn 0.3s ease;
}

.legal-content {
    max-width: 820px;
    margin: 0 auto;
    background: var(--white);
    color: var(--text-main);
    border-radius: var(--radius);
    padding: 50px;
    box-shadow: var(--shadow-lg);
    position: relative;
    line-height: 1.7;
}

.legal-close {
    position: absolute;
    top: 18px;
    right: 18px;
    background: var(--primary-dark);
    color: var(--white);
    border: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    font-size: 1.1rem;
    cursor: pointer;
    transition: var(--transition);
}

.legal-close:hover { background: var(--primary-light); }

.legal-content h1 {
    font-family: 'Playfair Display', serif;
    color: var(--primary-dark);
    font-size: 2rem;
    margin-bottom: 25px;
    padding-bottom: 12px;
    border-bottom: 3px solid var(--primary-light);
}

.legal-content h2 {
    font-size: 1.1rem;
    color: var(--primary-dark);
    margin: 28px 0 8px;
}

.legal-content p,
.legal-content li {
    font-size: 0.95rem;
    color: var(--text-main);
    margin-bottom: 10px;
}

.legal-content ul {
    padding-left: 22px;
    margin-bottom: 12px;
}

.legal-content a {
    color: var(--primary-light);
    text-decoration: none;
}

.legal-content a:hover { text-decoration: underline; }

/* --- FOOTER --- */
footer { background: #061829; color: #8892B0; text-align: center; padding: 30px 20px; font-size: 0.9rem; }
footer a { color: #B0C4DE; text-decoration: none; }
footer a:hover { color: var(--white); text-decoration: underline; }

@keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
@keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }

@media (max-width: 900px) {
    .about-section { flex-direction: column; }
    .service-grid { grid-template-columns: 1fr; }
    .enquiry-container { grid-template-columns: 1fr; }
    .hero-content h1 { font-size: 2.5rem; }
    .nav-links { display: none; }
    .checkbox-grid { grid-template-columns: 1fr; }
    .legal-content { padding: 35px 22px; }
}