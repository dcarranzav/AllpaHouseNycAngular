import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { BreadcrumbsComponent } from './shared/components/breadcrumbs/breadcrumbs.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, BreadcrumbsComponent],
  template: `
    <app-navbar></app-navbar>
    <app-breadcrumbs></app-breadcrumbs>
    <main>
      <router-outlet></router-outlet>
    </main>
    <footer class="footer-allpa">
      <div class="footer-top">
        <div class="container">
          <div class="row gy-4">
            <!-- Brand Column -->
            <div class="col-lg-4 col-md-6">
              <div class="footer-about">
                <h4 class="footer-brand">AllpaHouseNYC</h4>
                <p class="footer-description">
                  Hospitalidad ecuatoriana con elegancia contemporánea en el corazón de Nueva York. 
                  Tradición andina y sofisticación urbana en una experiencia única.
                </p>
                <div class="social-links d-flex gap-2 mt-3">
                  <a href="#" class="social-link" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
                  <a href="#" class="social-link" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
                  <a href="#" class="social-link" aria-label="Twitter"><i class="bi bi-twitter-x"></i></a>
                </div>
              </div>
            </div>
            <!-- Links Column -->
            <div class="col-lg-2 col-md-3 col-6">
              <h5 class="footer-title">Enlaces</h5>
              <ul class="footer-links">
                <li><a routerLink="/">Inicio</a></li>
                <li><a routerLink="/habitaciones">Habitaciones</a></li>
                <li><a routerLink="/login">Iniciar Sesión</a></li>
              </ul>
            </div>
            <!-- Services Column -->
            <div class="col-lg-2 col-md-3 col-6">
              <h5 class="footer-title">Servicios</h5>
              <ul class="footer-links">
                <li>WiFi de alta velocidad</li>
                <li>Desayuno gourmet</li>
                <li>Conserjería 24h</li>
                <li>Experiencias culturales</li>
              </ul>
            </div>
            <!-- Contact Column -->
            <div class="col-lg-4 col-md-6">
              <h5 class="footer-title">Contacto</h5>
              <ul class="footer-contact">
                <li><i class="bi bi-geo-alt me-2"></i> New York, NY</li>
                <li><i class="bi bi-telephone me-2"></i> +1 (000) 000-0000</li>
                <li><i class="bi bi-envelope me-2"></i> reservas&#64;allpahousenyc.com</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="container">
          <div class="row align-items-center">
            <div class="col-md-6">
              <p class="mb-0">&copy; 2026 AllpaHouseNYC. Todos los derechos reservados.</p>
            </div>
            <div class="col-md-6 text-md-end">
              <p class="mb-0">Tradición ecuatoriana en Nueva York</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    main {
      flex: 1;
    }

    /* Footer AllpaHouseNYC - Premium Style */
    .footer-allpa {
      background-color: #2E2E2E;
      color: #F4EFEA;
      font-size: 14px;
      font-family: 'Inter', sans-serif;
    }

    .footer-top {
      padding: 60px 0 40px;
      border-top: 3px solid #A65E2E;
    }

    .footer-brand {
      font-family: 'Playfair Display', serif;
      font-size: 1.5rem;
      font-weight: 600;
      color: #FAFAFA;
      letter-spacing: 1px;
      margin-bottom: 1rem;
    }

    .footer-title {
      font-family: 'Inter', sans-serif;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      position: relative;
      padding-bottom: 12px;
      margin-bottom: 20px;
      color: #A65E2E;
    }

    .footer-title::after {
      content: "";
      position: absolute;
      display: block;
      width: 30px;
      height: 2px;
      background: #A65E2E;
      bottom: 0;
      left: 0;
    }

    .footer-description {
      color: rgba(244, 239, 234, 0.85);
      line-height: 1.8;
      font-size: 14px;
    }

    .footer-links {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .footer-links li {
      margin-bottom: 10px;
      color: rgba(244, 239, 234, 0.75);
    }

    .footer-links a {
      color: rgba(244, 239, 234, 0.85);
      transition: all 0.3s ease;
      text-decoration: none;
    }

    .footer-links a:hover {
      color: #A65E2E;
      padding-left: 5px;
    }

    .footer-contact {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .footer-contact li {
      color: rgba(244, 239, 234, 0.85);
      margin-bottom: 12px;
      display: flex;
      align-items: center;
    }

    .footer-contact li i {
      color: #A65E2E;
    }

    .social-link {
      width: 40px;
      height: 40px;
      background: rgba(166, 94, 46, 0.15);
      border: 1px solid rgba(166, 94, 46, 0.3);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgba(244, 239, 234, 0.85);
      transition: all 0.3s ease;
      text-decoration: none;
    }

    .social-link:hover {
      background: #A65E2E;
      border-color: #A65E2E;
      color: #FAFAFA;
      transform: translateY(-3px);
    }

    .footer-bottom {
      background-color: rgba(0, 0, 0, 0.3);
      padding: 20px 0;
      border-top: 1px solid rgba(166, 94, 46, 0.2);
      color: rgba(244, 239, 234, 0.7);
      font-size: 13px;
    }

    @media (prefers-reduced-motion: reduce) {
      .social-link,
      .footer-links a {
        transition: none;
      }
      .social-link:hover {
        transform: none;
      }
    }
  `]
})
export class AppComponent {
  title = 'AllpaHouseNYC';
}
