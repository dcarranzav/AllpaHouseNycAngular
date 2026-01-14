import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- ========================= -->
    <!-- HERO SECTION - ALLPAHOUSENYC -->
    <!-- ========================= -->
    <section class="hero-allpa">
      <div class="hero-content">
        <div class="container">
          <div class="row align-items-center min-vh-85">
            <div class="col-lg-7">
              <span class="hero-badge">
                <i class="bi bi-geo-alt-fill me-2"></i>Nueva York, USA
              </span>
              <h1 class="hero-title">
                Un hogar ecuatoriano <br>
                <span class="text-gradient">con alma andina</span><br>
                en Nueva York
              </h1>
              <p class="hero-subtitle">
                Tradición • Hospitalidad • Elegancia
              </p>
              <p class="hero-description">
                Descubre AllpaHouseNYC, donde la calidez de la hospitalidad ecuatoriana 
                se encuentra con la sofisticación urbana de Manhattan. Una experiencia 
                cultural única para viajeros que buscan autenticidad.
              </p>
              
              <!-- Stats -->
              <div class="hero-stats">
                <div class="stat-item">
                  <span class="stat-number">4.9</span>
                  <span class="stat-label"><i class="bi bi-star-fill text-warning"></i> Calificación</span>
                </div>
                <div class="stat-divider"></div>
                <div class="stat-item">
                  <span class="stat-number">500+</span>
                  <span class="stat-label">Huéspedes Satisfechos</span>
                </div>
                <div class="stat-divider"></div>
                <div class="stat-item">
                  <span class="stat-number">24/7</span>
                  <span class="stat-label">Hospitalidad</span>
                </div>
              </div>

              <div class="hero-buttons">
                <a routerLink="/habitaciones" class="btn-allpa-primary">
                  <i class="bi bi-calendar-check me-2"></i>Reservar Ahora
                </a>
                @if (!isLoggedIn) {
                  <a routerLink="/register" class="btn-allpa-outline">
                    <i class="bi bi-person-plus me-2"></i>Crear Cuenta
                  </a>
                }
              </div>
            </div>
            <div class="col-lg-5 d-none d-lg-block">
              <div class="hero-image-container">
                <div class="hero-image-main">
                  <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80" alt="Suite AllpaHouseNYC">
                </div>
                <div class="hero-image-float">
                  <img src="https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?w=300&q=80" alt="Vista NYC">
                </div>
                <div class="hero-badge-nyc">
                  <i class="bi bi-geo-alt-fill"></i>
                  <span class="badge-text">Manhattan</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================= -->
    <!-- BARRA DE GARANTÍAS -->
    <!-- ========================= -->
    <section class="guarantees-bar">
      <div class="container">
        <div class="row text-center">
          <div class="col-6 col-md-3">
            <div class="guarantee-item">
              <i class="bi bi-shield-check"></i>
              <span>Reserva Segura</span>
            </div>
          </div>
          <div class="col-6 col-md-3">
            <div class="guarantee-item">
              <i class="bi bi-heart-fill"></i>
              <span>Atención Familiar</span>
            </div>
          </div>
          <div class="col-6 col-md-3">
            <div class="guarantee-item">
              <i class="bi bi-translate"></i>
              <span>Español & English</span>
            </div>
          </div>
          <div class="col-6 col-md-3">
            <div class="guarantee-item">
              <i class="bi bi-house-heart"></i>
              <span>Como en Casa</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================= -->
    <!-- QUIÉNES SOMOS -->
    <!-- ========================= -->
    <section class="about-section">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6">
            <div class="about-images">
              <div class="about-img-main">
                <img src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&q=80" 
                     alt="Interior AllpaHouseNYC">
              </div>
              <div class="about-img-overlay">
                <img src="https://images.unsplash.com/photo-1534430480872-3498386e7856?w=400&q=80" 
                     alt="Textiles Andinos">
              </div>
              <div class="about-experience-badge">
                <i class="bi bi-triangle exp-icon"></i>
                <span class="exp-text">Raíces<br>Andinas</span>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="about-content">
              <span class="section-overline">NUESTRA HISTORIA</span>
              <h2 class="section-title">La Experiencia<br><span class="text-gradient">AllpaHouse</span></h2>
              <p class="about-lead">
                <strong>AllpaHouseNYC</strong> nace del sueño de una familia ecuatoriana de compartir 
                la calidez andina con el mundo. "Allpa" significa <em>"tierra"</em> en quechua, 
                representando nuestras raíces y conexión con la tradición.
              </p>
              <p>
                En el corazón de Nueva York, hemos creado un refugio donde los viajeros 
                encuentran más que hospedaje: encuentran un hogar. Cada rincón cuenta una 
                historia de los Andes ecuatorianos, fusionada con la elegancia urbana neoyorquina.
              </p>
              <div class="about-features">
                <div class="about-feature">
                  <div class="feature-icon-circle">
                    <i class="bi bi-geo-alt"></i>
                  </div>
                  <div class="feature-text">
                    <h5>Ubicación Estratégica</h5>
                    <p>A minutos de Times Square y Central Park</p>
                  </div>
                </div>
                <div class="about-feature">
                  <div class="feature-icon-circle">
                    <i class="bi bi-palette"></i>
                  </div>
                  <div class="feature-text">
                    <h5>Diseño Andino-Urbano</h5>
                    <p>Textiles artesanales y arquitectura moderna</p>
                  </div>
                </div>
                <div class="about-feature">
                  <div class="feature-icon-circle">
                    <i class="bi bi-people"></i>
                  </div>
                  <div class="feature-text">
                    <h5>Hospitalidad de Familia</h5>
                    <p>Atención personalizada con calidez ecuatoriana</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================= -->
    <!-- SERVICIOS PREMIUM -->
    <!-- ========================= -->
    <section class="services-section">
      <div class="container">
        <div class="text-center mb-5">
          <span class="section-overline">COMODIDADES</span>
          <h2 class="section-title">Servicios <span class="text-gradient">Exclusivos</span></h2>
          <p class="section-subtitle">Todo lo que necesitas para una estadía memorable en la Gran Manzana</p>
        </div>
        <div class="row g-4">
          <div class="col-md-6 col-lg-3">
            <div class="service-card">
              <div class="service-icon">
                <i class="bi bi-wifi"></i>
              </div>
              <h5>WiFi Premium</h5>
              <p>Conexión de alta velocidad para trabajo y entretenimiento</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-3">
            <div class="service-card">
              <div class="service-icon">
                <i class="bi bi-cup-hot"></i>
              </div>
              <h5>Desayuno Andino</h5>
              <p>Sabores ecuatorianos auténticos cada mañana</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-3">
            <div class="service-card">
              <div class="service-icon">
                <i class="bi bi-compass"></i>
              </div>
              <h5>Guía Local</h5>
              <p>Consejos personalizados para explorar NYC</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-3">
            <div class="service-card">
              <div class="service-icon">
                <i class="bi bi-shield-check"></i>
              </div>
              <h5>Seguridad 24/7</h5>
              <p>Tu tranquilidad es nuestra prioridad</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================= -->
    <!-- EXPLORA NYC -->
    <!-- ========================= -->
    <section class="explore-section">
      <div class="container">
        <div class="text-center mb-5">
          <span class="section-overline">DESCUBRE</span>
          <h2 class="section-title">Explora <span class="text-gradient">Nueva York</span></h2>
          <p class="section-subtitle">Los mejores destinos a minutos de AllpaHouseNYC</p>
        </div>
        <div class="row g-4">
          <div class="col-md-6 col-lg-3">
            <div class="explore-card">
              <div class="explore-image">
                <img src="https://images.unsplash.com/photo-1534430480872-3498386e7856?w=400&q=80" 
                     alt="Times Square">
                <div class="explore-overlay"></div>
              </div>
              <div class="explore-content">
                <div class="explore-icon">
                  <i class="bi bi-building"></i>
                </div>
                <h5>Times Square</h5>
                <p>El corazón luminoso de Manhattan</p>
              </div>
            </div>
          </div>
          <div class="col-md-6 col-lg-3">
            <div class="explore-card">
              <div class="explore-image">
                <img src="https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?w=400&q=80" 
                     alt="Central Park">
                <div class="explore-overlay"></div>
              </div>
              <div class="explore-content">
                <div class="explore-icon">
                  <i class="bi bi-tree"></i>
                </div>
                <h5>Central Park</h5>
                <p>El oasis verde de la ciudad</p>
              </div>
            </div>
          </div>
          <div class="col-md-6 col-lg-3">
            <div class="explore-card">
              <div class="explore-image">
                <img src="https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=400&q=80" 
                     alt="Estatua de la Libertad">
                <div class="explore-overlay"></div>
              </div>
              <div class="explore-content">
                <div class="explore-icon">
                  <i class="bi bi-award"></i>
                </div>
                <h5>Estatua de la Libertad</h5>
                <p>Símbolo icónico de libertad</p>
              </div>
            </div>
          </div>
          <div class="col-md-6 col-lg-3">
            <div class="explore-card">
              <div class="explore-image">
                <img src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&q=80" 
                     alt="Brooklyn Bridge">
                <div class="explore-overlay"></div>
              </div>
              <div class="explore-content">
                <div class="explore-icon">
                  <i class="bi bi-signpost-2"></i>
                </div>
                <h5>Brooklyn Bridge</h5>
                <p>Vistas panorámicas increíbles</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================= -->
    <!-- TESTIMONIOS -->
    <!-- ========================= -->
    <section class="testimonials-section">
      <div class="container">
        <div class="text-center mb-5">
          <span class="section-overline-light">TESTIMONIOS</span>
          <h2 class="section-title text-white">Lo Que Dicen <span class="text-allpa-light">Nuestros Huéspedes</span></h2>
        </div>
        <div class="row g-4">
          <div class="col-md-4">
            <div class="testimonial-card">
              <div class="testimonial-stars">
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
              </div>
              <p class="testimonial-text">
                "Sentirme en casa estando tan lejos de Ecuador fue una experiencia increíble. 
                La decoración andina y la calidez del servicio me hicieron sentir como en familia."
              </p>
              <div class="testimonial-author">
                <div class="author-avatar">MC</div>
                <div class="author-info">
                  <h6>María Córdova</h6>
                  <span>Quito, Ecuador</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="testimonial-card featured">
              <div class="testimonial-stars">
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
              </div>
              <p class="testimonial-text">
                "La ubicación es perfecta para explorar Manhattan. El desayuno con sabores 
                ecuatorianos fue un plus inesperado. Definitivamente volveré."
              </p>
              <div class="testimonial-author">
                <div class="author-avatar">JP</div>
                <div class="author-info">
                  <h6>James Patterson</h6>
                  <span>Chicago, USA</span>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-4">
            <div class="testimonial-card">
              <div class="testimonial-stars">
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
                <i class="bi bi-star-fill"></i>
              </div>
              <p class="testimonial-text">
                "Viajamos en familia y el trato fue excepcional. Los textiles andinos 
                en la decoración dan un toque único y elegante al lugar."
              </p>
              <div class="testimonial-author">
                <div class="author-avatar">AS</div>
                <div class="author-info">
                  <h6>Ana Sánchez</h6>
                  <span>Madrid, España</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ========================= -->
    <!-- CALL TO ACTION -->
    <!-- ========================= -->
    <section class="cta-section">
      <div class="container text-center">
        <span class="cta-icon"><i class="bi bi-building"></i></span>
        <h2>Reserve su estadía en AllpaHouseNYC</h2>
        <p>Descubra la hospitalidad ecuatoriana en el corazón de Nueva York</p>
        <a routerLink="/habitaciones" class="btn-allpa-cta">
          <i class="bi bi-calendar-check me-2"></i>Hacer Reservación
        </a>
      </div>
    </section>
  `,
  styles: [`
    /* ==================== VARIABLES LOCALES ALLPAHOUSENYC ==================== */
    :host {
      --terracota: #A65E2E;
      --terracota-dark: #7A4420;
      --terracota-light: #C4784A;
      --terracota-lighter: #D4956E;
      --terracota-accent: #E8B896;
      --verde-musgo: #4E6B5C;
      --verde-musgo-light: #6A8B7A;
      --gris-urbano: #2E2E2E;
      --beige: #F4EFEA;
      --blanco-calido: #FAFAFA;
    }

    /* ==================== ANIMATIONS ==================== */
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(40px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeInLeft {
      from {
        opacity: 0;
        transform: translateX(-40px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes fadeInRight {
      from {
        opacity: 0;
        transform: translateX(40px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes scaleIn {
      from {
        opacity: 0;
        transform: scale(0.8);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.05); opacity: 0.9; }
    }

    @keyframes shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }

    @keyframes slideInScale {
      from {
        opacity: 0;
        transform: scale(0.9) translateY(30px);
      }
      to {
        opacity: 1;
        transform: scale(1) translateY(0);
      }
    }

    /* ==================== HERO SECTION ALLPAHOUSENYC ==================== */
    .hero-allpa {
      min-height: 100vh;
      background: linear-gradient(135deg, #1C1917 0%, #2E2E2E 50%, #44403C 100%);
      position: relative;
      overflow: hidden;
    }

    .hero-allpa::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      width: 55%;
      height: 100%;
      background: url('https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?w=1920&q=80') center/cover;
      opacity: 0.12;
      clip-path: polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%);
      animation: fadeInRight 1.2s ease-out;
    }

    .hero-allpa::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 200px;
      background: linear-gradient(to top, rgba(28, 25, 23, 0.8), transparent);
    }

    .hero-content {
      position: relative;
      z-index: 1;
    }

    .min-vh-85 {
      min-height: 85vh;
    }

    .hero-badge {
      display: inline-block;
      background: rgba(166, 94, 46, 0.2);
      backdrop-filter: blur(10px);
      color: var(--terracota-accent);
      padding: 0.5rem 1.25rem;
      border-radius: 50px;
      font-size: 0.85rem;
      font-weight: 500;
      margin-bottom: 1.5rem;
      border: 1px solid rgba(166, 94, 46, 0.3);
      animation: fadeInUp 0.8s ease-out 0.2s backwards;
    }

    .hero-title {
      font-family: 'Playfair Display', serif;
      font-size: 3.5rem;
      font-weight: 700;
      color: var(--blanco-calido);
      line-height: 1.15;
      margin-bottom: 1rem;
      animation: fadeInUp 0.8s ease-out 0.4s backwards;
    }

    .text-gradient {
      background: linear-gradient(135deg, var(--terracota-accent) 0%, var(--terracota) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .hero-subtitle {
      font-size: 1.25rem;
      color: var(--terracota-light);
      font-weight: 500;
      margin-bottom: 1rem;
      letter-spacing: 2px;
      animation: fadeInUp 0.8s ease-out 0.5s backwards;
    }

    .hero-description {
      color: rgba(255, 255, 255, 0.7);
      font-size: 1.05rem;
      max-width: 520px;
      margin-bottom: 2rem;
      line-height: 1.7;
      animation: fadeInUp 0.8s ease-out 0.6s backwards;
    }

    .hero-stats {
      display: flex;
      gap: 2rem;
      margin-bottom: 2.5rem;
      animation: fadeInUp 0.8s ease-out 0.7s backwards;
    }

    .stat-item {
      text-align: center;
      transition: transform 0.3s ease;
    }

    .stat-item:hover {
      transform: translateY(-5px);
    }

    .stat-number {
      display: block;
      font-size: 2rem;
      font-weight: 700;
      color: var(--blanco-calido);
      font-family: 'Playfair Display', serif;
    }

    .stat-label {
      font-size: 0.85rem;
      color: rgba(255, 255, 255, 0.6);
    }

    .stat-divider {
      width: 1px;
      background: rgba(166, 94, 46, 0.4);
    }

    .hero-buttons {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      animation: fadeInUp 0.8s ease-out 0.8s backwards;
    }

    .btn-allpa-primary {
      display: inline-flex;
      align-items: center;
      padding: 1rem 2rem;
      background: linear-gradient(135deg, var(--terracota-light) 0%, var(--terracota) 100%);
      color: white;
      font-weight: 600;
      border-radius: 8px;
      text-decoration: none;
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      box-shadow: 0 8px 24px rgba(166, 94, 46, 0.4);
      position: relative;
      overflow: hidden;
    }

    .btn-allpa-primary::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
      transition: left 0.5s ease;
    }

    .btn-allpa-primary:hover::before {
      left: 100%;
    }

    .btn-allpa-primary:hover {
      transform: translateY(-4px) scale(1.02);
      box-shadow: 0 16px 40px rgba(166, 94, 46, 0.5);
      color: white;
    }

    .btn-allpa-outline {
      display: inline-flex;
      align-items: center;
      padding: 1rem 2rem;
      background: transparent;
      color: var(--blanco-calido);
      font-weight: 600;
      border: 2px solid rgba(166, 94, 46, 0.5);
      border-radius: 8px;
      text-decoration: none;
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    .btn-allpa-outline:hover {
      background: rgba(166, 94, 46, 0.2);
      border-color: var(--terracota);
      color: var(--blanco-calido);
      transform: translateY(-4px);
    }

    /* Hero Images */
    .hero-image-container {
      position: relative;
      padding: 2rem;
      animation: slideInScale 1s ease-out 0.5s backwards;
    }

    .hero-image-main img {
      width: 100%;
      height: 450px;
      object-fit: cover;
      border-radius: 16px;
      box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4);
      border: 3px solid rgba(166, 94, 46, 0.3);
      transition: all 0.5s ease;
    }

    .hero-image-container:hover .hero-image-main img {
      transform: scale(1.02);
      box-shadow: 0 40px 80px rgba(0, 0, 0, 0.5);
    }

    .hero-image-float {
      position: absolute;
      bottom: 0;
      left: 0;
      animation: float 6s ease-in-out infinite;
    }

    .hero-image-float img {
      width: 160px;
      height: 120px;
      object-fit: cover;
      border-radius: 12px;
      border: 3px solid var(--blanco-calido);
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
    }

    .hero-badge-nyc {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: rgba(166, 94, 46, 0.9);
      backdrop-filter: blur(10px);
      padding: 0.75rem 1rem;
      border-radius: 12px;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: white;
      font-weight: 600;
      font-size: 0.9rem;
    }

    .hero-badge-nyc span:first-child {
      font-size: 1.5rem;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-20px); }
    }

    /* ==================== GUARANTEES BAR ==================== */
    .guarantees-bar {
      background: var(--terracota);
      padding: 1.25rem 0;
      animation: fadeInUp 0.6s ease-out;
    }

    .guarantee-item {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      color: white;
      font-size: 0.9rem;
      font-weight: 500;
      transition: transform 0.3s ease;
    }

    .guarantee-item:hover {
      transform: scale(1.05);
    }

    .guarantee-item i {
      font-size: 1.25rem;
      opacity: 0.9;
    }

    /* ==================== ABOUT SECTION ==================== */
    .about-section {
      padding: 100px 0;
      background: var(--beige);
    }

    .about-images {
      position: relative;
      padding: 2rem;
    }

    .about-img-main img {
      width: 100%;
      height: 500px;
      object-fit: cover;
      border-radius: 16px;
      box-shadow: 0 20px 50px rgba(166, 94, 46, 0.15);
      transition: all 0.5s ease;
    }

    .about-images:hover .about-img-main img {
      transform: scale(1.02);
      box-shadow: 0 30px 70px rgba(166, 94, 46, 0.2);
    }

    .about-img-overlay {
      position: absolute;
      bottom: 0;
      right: 0;
      animation: float 6s ease-in-out infinite;
    }

    .about-img-overlay img {
      width: 200px;
      height: 160px;
      object-fit: cover;
      border-radius: 12px;
      border: 5px solid var(--blanco-calido);
      box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
      transition: all 0.4s ease;
    }

    .about-images:hover .about-img-overlay img {
      transform: scale(1.05);
    }

    .about-experience-badge {
      position: absolute;
      top: 0;
      right: 3rem;
      background: linear-gradient(135deg, var(--verde-musgo) 0%, var(--verde-musgo-light) 100%);
      color: white;
      padding: 1.5rem;
      border-radius: 12px;
      text-align: center;
      box-shadow: 0 10px 30px rgba(78, 107, 92, 0.4);
      animation: pulse 3s ease-in-out infinite;
    }

    .exp-icon {
      display: block;
      font-size: 2rem;
      margin-bottom: 0.25rem;
    }

    .exp-text {
      font-size: 0.85rem;
      font-weight: 600;
      opacity: 0.95;
    }

    .section-overline {
      display: inline-block;
      color: var(--terracota);
      font-size: 0.85rem;
      font-weight: 600;
      letter-spacing: 3px;
      text-transform: uppercase;
      margin-bottom: 0.5rem;
    }

    .section-overline-light {
      display: inline-block;
      color: var(--terracota-accent);
      font-size: 0.85rem;
      font-weight: 600;
      letter-spacing: 3px;
      text-transform: uppercase;
      margin-bottom: 0.5rem;
    }

    .section-title {
      font-family: 'Playfair Display', serif;
      font-size: 2.75rem;
      font-weight: 700;
      color: var(--gris-urbano);
      margin-bottom: 1.5rem;
    }

    .section-subtitle {
      color: #6b7c79;
      font-size: 1.1rem;
      max-width: 600px;
      margin: 0 auto;
    }

    .about-content {
      padding-left: 2rem;
    }

    .about-lead {
      font-size: 1.15rem;
      color: #44403C;
      margin-bottom: 1rem;
    }

    .about-features {
      margin-top: 2rem;
    }

    .about-feature {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 1.5rem;
      transition: transform 0.3s ease;
    }

    .about-feature:hover {
      transform: translateX(10px);
    }

    .feature-icon-circle {
      width: 50px;
      height: 50px;
      background: linear-gradient(135deg, var(--terracota) 0%, var(--terracota-light) 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: all 0.4s ease;
    }

    .about-feature:hover .feature-icon-circle {
      transform: scale(1.1) rotate(10deg);
      background: linear-gradient(135deg, var(--verde-musgo) 0%, var(--verde-musgo-light) 100%);
    }

    .feature-icon-circle i {
      color: white;
      font-size: 1.25rem;
    }

    .feature-text h5 {
      font-size: 1.1rem;
      font-weight: 600;
      color: var(--gris-urbano);
      margin-bottom: 0.25rem;
      font-family: 'Playfair Display', serif;
      transition: color 0.3s ease;
    }

    .about-feature:hover .feature-text h5 {
      color: var(--terracota);
    }

    .feature-text p {
      font-size: 0.9rem;
      color: #78716C;
      margin: 0;
    }

    /* ==================== SERVICES SECTION ==================== */
    .services-section {
      padding: 100px 0;
      background: var(--blanco-calido);
    }

    .service-card {
      background: var(--beige);
      padding: 2.5rem 2rem;
      border-radius: 16px;
      text-align: center;
      transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      height: 100%;
      border: 1px solid rgba(166, 94, 46, 0.08);
      position: relative;
      overflow: hidden;
    }

    .service-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 4px;
      background: linear-gradient(90deg, var(--terracota) 0%, var(--terracota-light) 100%);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.4s ease;
    }

    .service-card:hover::before {
      transform: scaleX(1);
    }

    .service-card:hover {
      transform: translateY(-15px);
      background: white;
      box-shadow: 0 30px 70px rgba(166, 94, 46, 0.15);
    }

    .service-icon {
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, var(--terracota) 0%, var(--terracota-light) 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.5rem;
      transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      position: relative;
    }

    .service-icon::after {
      content: '';
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      border: 2px solid var(--terracota);
      opacity: 0;
      transform: scale(1.3);
      transition: all 0.4s ease;
    }

    .service-card:hover .service-icon::after {
      opacity: 0.3;
      transform: scale(1.5);
    }

    .service-icon i {
      font-size: 2rem;
      color: white;
    }

    .service-card:hover .service-icon {
      background: linear-gradient(135deg, var(--verde-musgo) 0%, var(--verde-musgo-light) 100%);
      transform: scale(1.15) rotate(10deg);
    }

    .service-card h5 {
      font-weight: 600;
      color: var(--gris-urbano);
      margin-bottom: 0.75rem;
      font-family: 'Playfair Display', serif;
      transition: color 0.3s ease;
    }

    .service-card:hover h5 {
      color: var(--terracota);
    }

    .service-card p {
      color: #78716C;
      font-size: 0.9rem;
      margin: 0;
    }

    /* ==================== EXPLORE SECTION ==================== */
    .explore-section {
      padding: 100px 0;
      background: var(--beige);
    }

    .explore-card {
      background: white;
      border-radius: 16px;
      overflow: hidden;
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      box-shadow: 0 5px 20px rgba(166, 94, 46, 0.08);
    }

    .explore-card:hover {
      transform: translateY(-12px) scale(1.02);
      box-shadow: 0 30px 60px rgba(166, 94, 46, 0.15);
    }

    .explore-image {
      position: relative;
      height: 180px;
      overflow: hidden;
    }

    .explore-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s ease;
    }

    .explore-card:hover .explore-image img {
      transform: scale(1.15);
    }

    .explore-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to bottom, transparent 0%, rgba(166, 94, 46, 0.3) 100%);
      opacity: 0;
      transition: opacity 0.4s ease;
    }

    .explore-card:hover .explore-overlay {
      opacity: 1;
    }

    .explore-content {
      padding: 1.5rem;
      text-align: center;
    }

    .explore-icon {
      width: 56px;
      height: 56px;
      background: linear-gradient(135deg, var(--terracota) 0%, var(--terracota-light) 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: -44px auto 1rem;
      position: relative;
      z-index: 2;
      box-shadow: 0 8px 20px rgba(166, 94, 46, 0.3);
      transition: all 0.4s ease;
    }

    .explore-icon i {
      color: white;
      font-size: 1.4rem;
    }

    .explore-card:hover .explore-icon {
      background: linear-gradient(135deg, var(--verde-musgo) 0%, var(--verde-musgo-light) 100%);
      transform: scale(1.15) rotate(10deg);
    }

    .explore-content h5 {
      font-weight: 600;
      color: var(--gris-urbano);
      margin-bottom: 0.5rem;
      font-size: 1rem;
      font-family: 'Playfair Display', serif;
    }

    .explore-card:hover .explore-content h5 {
      color: var(--terracota);
    }

    .explore-content p {
      font-size: 0.85rem;
      color: #78716C;
      margin: 0;
    }

    /* ==================== TESTIMONIALS SECTION ==================== */
    .testimonials-section {
      padding: 100px 0;
      background: linear-gradient(135deg, var(--gris-urbano) 0%, #1C1917 100%);
    }

    .text-allpa-light {
      color: var(--terracota-accent);
    }

    .testimonial-card {
      background: white;
      padding: 2rem;
      border-radius: 16px;
      height: 100%;
      transition: all 0.3s ease;
    }

    .testimonial-card.featured {
      transform: scale(1.05);
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
      border: 2px solid var(--terracota);
    }

    .testimonial-card:hover {
      transform: translateY(-10px);
    }

    .testimonial-card.featured:hover {
      transform: scale(1.05) translateY(-10px);
    }

    .testimonial-stars {
      display: flex;
      gap: 0.25rem;
      margin-bottom: 1rem;
    }

    .testimonial-stars i {
      color: #f59e0b;
    }

    .testimonial-text {
      color: #44403C;
      font-size: 0.95rem;
      line-height: 1.7;
      margin-bottom: 1.5rem;
      font-style: italic;
    }

    .testimonial-author {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .author-avatar {
      width: 48px;
      height: 48px;
      background: linear-gradient(135deg, var(--terracota) 0%, var(--terracota-light) 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 600;
    }

    .author-info h6 {
      font-weight: 600;
      color: var(--gris-urbano);
      margin: 0;
    }

    .author-info span {
      font-size: 0.85rem;
      color: #78716C;
    }

    /* ==================== CTA SECTION ==================== */
    .cta-section {
      padding: 100px 0;
      background: linear-gradient(135deg, var(--beige) 0%, #E8E0D8 100%);
      position: relative;
      overflow: hidden;
    }

    .cta-section::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, rgba(166, 94, 46, 0.08) 0%, transparent 70%);
      animation: pulse 4s ease-in-out infinite;
    }

    .cta-icon {
      font-size: 3.5rem;
      display: block;
      margin-bottom: 1.5rem;
      color: var(--terracota);
      position: relative;
      z-index: 1;
    }

    .cta-section h2 {
      font-family: 'Playfair Display', serif;
      font-size: 2.75rem;
      font-weight: 700;
      color: var(--gris-urbano);
      margin-bottom: 1rem;
      position: relative;
      z-index: 1;
    }

    .cta-section p {
      color: #78716C;
      font-size: 1.15rem;
      margin-bottom: 2.5rem;
      position: relative;
      z-index: 1;
    }

    .btn-allpa-cta {
      display: inline-flex;
      align-items: center;
      padding: 1.25rem 3rem;
      background: linear-gradient(135deg, var(--terracota) 0%, var(--terracota-light) 100%);
      color: white;
      font-weight: 600;
      font-size: 1.1rem;
      border-radius: 8px;
      text-decoration: none;
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      box-shadow: 0 10px 30px rgba(166, 94, 46, 0.4);
      position: relative;
      z-index: 1;
      overflow: hidden;
    }

    .btn-allpa-cta::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent);
      transition: left 0.6s ease;
    }

    .btn-allpa-cta:hover::before {
      left: 100%;
    }

    .btn-allpa-cta:hover {
      transform: translateY(-5px) scale(1.03);
      box-shadow: 0 20px 50px rgba(166, 94, 46, 0.5);
      color: white;
    }

    /* ==================== RESPONSIVE ==================== */
    @media (max-width: 991px) {
      .hero-title {
        font-size: 2.5rem;
      }

      .hero-stats {
        gap: 1.5rem;
      }

      .about-content {
        padding-left: 0;
        margin-top: 3rem;
      }

      .section-title {
        font-size: 2.25rem;
      }

      .cta-section h2 {
        font-size: 2.25rem;
      }
    }

    @media (max-width: 767px) {
      .hero-title {
        font-size: 2rem;
      }

      .hero-stats {
        gap: 1rem;
      }

      .stat-number {
        font-size: 1.5rem;
      }

      .testimonial-card.featured {
        transform: none;
      }

      .cta-section h2 {
        font-size: 1.75rem;
      }
    }

    /* ==================== REDUCED MOTION ==================== */
    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }

      .hero-badge,
      .hero-title,
      .hero-subtitle,
      .hero-description,
      .hero-stats,
      .hero-buttons,
      .hero-image-container,
      .hero-allpa::before {
        animation: none;
      }

      .about-img-overlay {
        animation: none;
      }

      .about-experience-badge {
        animation: none;
      }

      .cta-section::before {
        animation: none;
      }
    }
  `]
})
export class HomeComponent {
  private authService = inject(AuthService);

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }
}
