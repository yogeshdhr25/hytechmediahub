'use client';

import { useState, useEffect } from 'react';

export default function HeroLanding() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --primary: #00b4d8;
          --accent: #0096c7;
          --dark: #0a1428;
          --light: #f8f9fa;
          --success: #06d6a0;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: var(--dark);
          color: #fff;
          overflow-x: hidden;
          line-height: 1.6;
        }

        /* Navigation */
        nav {
          position: fixed;
          top: 0;
          width: 100%;
          padding: 1.5rem 5%;
          background: rgba(10, 20, 40, 0.8);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 180, 216, 0.1);
          z-index: 1000;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 1.5rem;
          font-weight: 900;
          background: linear-gradient(135deg, var(--primary), var(--success));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: -1px;
        }

        nav ul {
          display: flex;
          gap: 3rem;
          list-style: none;
        }

        nav a {
          color: #fff;
          text-decoration: none;
          font-size: 0.95rem;
          transition: color 0.3s;
          position: relative;
        }

        nav a:hover {
          color: var(--primary);
        }

        nav a::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--primary);
          transition: width 0.3s;
        }

        nav a:hover::after {
          width: 100%;
        }

        /* Hero Section */
        .hero {
          margin-top: 80px;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 5rem 5%;
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, var(--dark) 0%, #0d1f3a 100%);
        }

        .hero::before {
          content: '';
          position: absolute;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(0, 180, 216, 0.1) 0%, transparent 70%);
          border-radius: 50%;
          top: -100px;
          right: -100px;
          animation: float 6s ease-in-out infinite;
        }

        .hero::after {
          content: '';
          position: absolute;
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(6, 214, 160, 0.08) 0%, transparent 70%);
          border-radius: 50%;
          bottom: 50px;
          left: 10%;
          animation: float 8s ease-in-out infinite reverse;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(30px); }
        }

        .hero-content {
          position: relative;
          z-index: 10;
          max-width: 1000px;
          text-align: center;
        }

        .hero h1 {
          font-size: 4rem;
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          animation: slideUp 0.8s ease;
        }

        .hero h1 span {
          background: linear-gradient(135deg, var(--primary), var(--success));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero p {
          font-size: 1.3rem;
          color: #aaa;
          margin-bottom: 2.5rem;
          animation: slideUp 0.8s ease 0.2s backwards;
        }

        .cta-buttons {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          animation: slideUp 0.8s ease 0.4s backwards;
          flex-wrap: wrap;
        }

        .btn {
          padding: 1rem 2.5rem;
          font-size: 1rem;
          font-weight: 600;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s;
          text-decoration: none;
          display: inline-block;
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--primary), var(--accent));
          color: #fff;
          box-shadow: 0 10px 30px rgba(0, 180, 216, 0.3);
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(0, 180, 216, 0.4);
        }

        .btn-secondary {
          background: transparent;
          color: var(--primary);
          border: 2px solid var(--primary);
        }

        .btn-secondary:hover {
          background: var(--primary);
          color: var(--dark);
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Stats Section */
        .stats {
          padding: 5rem 5%;
          background: linear-gradient(135deg, #0d1f3a 0%, var(--dark) 100%);
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .stat-card {
          padding: 2rem;
          border-radius: 15px;
          background: rgba(0, 180, 216, 0.05);
          border: 1px solid rgba(0, 180, 216, 0.1);
          text-align: center;
          transition: all 0.3s;
        }

        .stat-card:hover {
          background: rgba(0, 180, 216, 0.1);
          transform: translateY(-10px);
          border-color: rgba(0, 180, 216, 0.3);
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 900;
          background: linear-gradient(135deg, var(--primary), var(--success));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: #aaa;
          font-size: 0.95rem;
        }

        /* Services Section */
        .services {
          padding: 5rem 5%;
          background: var(--dark);
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 900;
          margin-bottom: 3rem;
          text-align: center;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .service-card {
          padding: 2.5rem;
          border-radius: 20px;
          background: linear-gradient(135deg, rgba(0, 180, 216, 0.08) 0%, rgba(6, 214, 160, 0.05) 100%);
          border: 1px solid rgba(0, 180, 216, 0.15);
          transition: all 0.3s;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .service-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
          transition: left 0.5s;
        }

        .service-card:hover::before {
          left: 100%;
        }

        .service-card:hover {
          background: linear-gradient(135deg, rgba(0, 180, 216, 0.15) 0%, rgba(6, 214, 160, 0.1) 100%);
          transform: translateY(-10px);
        }

        .service-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .service-title {
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .service-desc {
          color: #aaa;
          font-size: 0.95rem;
        }

        /* Footer */
        footer {
          padding: 3rem 5%;
          background: rgba(0, 20, 40, 0.5);
          border-top: 1px solid rgba(0, 180, 216, 0.1);
          text-align: center;
          color: #888;
        }

        footer p {
          margin-bottom: 1rem;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          gap: 2rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .footer-links a {
          color: var(--primary);
          text-decoration: none;
          transition: color 0.3s;
        }

        .footer-links a:hover {
          color: var(--success);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .hero h1 {
            font-size: 2.5rem;
          }

          .hero p {
            font-size: 1.1rem;
          }

          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }

          nav ul {
            display: none;
          }

          .section-title {
            font-size: 1.8rem;
          }
        }
      `}</style>

      {/* Navigation */}
      <nav>
        <div className="logo">HY TECH</div>
        <ul>
          <li><a href="#hero">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="hero">
        <div className="hero-content">
          <h1>Your Digital <span>Growth Partner</span></h1>
          <p>Transform your healthcare brand with cutting-edge social media & video marketing. We help hospitals, clinics, and practitioners reach their patients with impact.</p>
          <div className="cta-buttons">
            <button className="btn btn-primary">Start Your Growth</button>
            <button className="btn btn-secondary">View Our Work</button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat-card">
          <div className="stat-number">100+</div>
          <div className="stat-label">Active Clients</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">500M+</div>
          <div className="stat-label">Monthly Reach</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">45%</div>
          <div className="stat-label">Avg Growth</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">1 Yr</div>
          <div className="stat-label">Track Record</div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services" id="services">
        <h2 className="section-title">What We Do</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">📱</div>
            <div className="service-title">Social Media Management</div>
            <div className="service-desc">Strategic content creation & community management across all platforms for healthcare brands.</div>
          </div>
          <div className="service-card">
            <div className="service-icon">🎬</div>
            <div className="service-title">Video Production</div>
            <div className="service-desc">Premium video content, reels, and testimonials that convert patients and build trust.</div>
          </div>
          <div className="service-card">
            <div className="service-icon">🎯</div>
            <div className="service-title">Campaign Strategy</div>
            <div className="service-desc">Data-driven campaigns designed to reach your ideal patients and drive conversions.</div>
          </div>
          <div className="service-card">
            <div className="service-icon">🌐</div>
            <div className="service-title">Web Design</div>
            <div className="service-desc">Beautiful, conversion-optimized websites that showcase your healthcare expertise.</div>
          </div>
          <div className="service-card">
            <div className="service-icon">📊</div>
            <div className="service-title">Analytics & Reporting</div>
            <div className="service-desc">Transparent reporting with actionable insights to measure your growth ROI.</div>
          </div>
          <div className="service-card">
            <div className="service-icon">🚀</div>
            <div className="service-title">Growth Consulting</div>
            <div className="service-desc">Strategic guidance to help your healthcare brand dominate your market.</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p><strong>HY TECH MEDIA HUB</strong> — Your Digital Growth Partner</p>
        <p>Based in Pune | Serving Maharashtra | Specializing in Healthcare Marketing</p>
        <div className="footer-links">
          <a href="tel:+919607080897">+91 9607080897</a>
          <a href="mailto:info@hytechmediahub.com">info@hytechmediahub.com</a>
          <a href="#">Follow Us</a>
        </div>
        <p>&copy; 2026 HY TECH MEDIA HUB. All rights reserved.</p>
      </footer>
    </>
  );
}
