import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

interface AdminMenuItem {
    icon: string;
    label: string;
    route: string;
    description: string;
    color: string;
}

@Component({
    selector: 'app-admin-dashboard',
    standalone: true,
    imports: [CommonModule, RouterModule],
    template: `
    <div class="admin-container">
      <!-- Header con efecto parallax -->
      <div class="admin-header">
        <div class="header-bg"></div>
        <div class="header-overlay"></div>
        <div class="container position-relative">
          <div class="row align-items-center py-5">
            <div class="col-lg-8">
              <div class="header-content animate-slideInLeft">
                <span class="welcome-badge">
                  <i class="bi bi-shield-check me-2"></i>Panel Administrativo
                </span>
                <h1 class="display-4 fw-bold text-white mt-3 mb-2">
                  Bienvenido, {{ currentUser?.nombre }}
                </h1>
                <p class="lead text-white-50 mb-0">
                  Centro de control AllpaHouseNYC. Gestione todos los aspectos de su hotel desde aquí.
                </p>
              </div>
            </div>
            <div class="col-lg-4 text-end d-none d-lg-block">
              <div class="header-icon animate-float">
                <i class="bi bi-gear-wide-connected"></i>
              </div>
            </div>
          </div>
        </div>
        <div class="header-wave">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
          </svg>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="container stats-section">
        <div class="row g-4">
          @for (stat of statsCards; track stat.label; let i = $index) {
            <div class="col-6 col-lg-3">
              <div class="stat-card animate-scaleIn" [style.animation-delay]="(i * 100) + 'ms'">
                <div class="stat-icon" [style.background]="stat.gradient">
                  <i class="bi {{ stat.icon }}"></i>
                </div>
                <div class="stat-content">
                  <span class="stat-value">{{ stat.value }}</span>
                  <span class="stat-label">{{ stat.label }}</span>
                </div>
                <div class="stat-decoration"></div>
              </div>
            </div>
          }
        </div>
      </div>

      <!-- Menu Grid -->
      <div class="container py-5">
        <div class="section-header text-center mb-5 animate-fadeInUp">
          <span class="section-tag">Módulos del Sistema</span>
          <h2 class="section-title">Gestión Integral</h2>
          <div class="section-divider">
            <span></span>
            <i class="bi bi-diamond-fill"></i>
            <span></span>
          </div>
        </div>

        <div class="menu-grid">
          @for (item of menuItems; track item.route; let i = $index) {
            <a [routerLink]="item.route" class="menu-card animate-fadeInUp" [style.animation-delay]="(i * 80) + 'ms'">
              <div class="card-glow" [style.background]="item.color"></div>
              <div class="card-content">
                <div class="icon-wrapper" [style.background]="item.color">
                  <i class="bi {{ item.icon }}"></i>
                </div>
                <h3 class="card-title">{{ item.label }}</h3>
                <p class="card-desc">{{ item.description }}</p>
                <div class="card-arrow">
                  <i class="bi bi-arrow-right"></i>
                </div>
              </div>
              <div class="card-border" [style.--border-color]="item.color"></div>
            </a>
          }
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="quick-actions-section">
        <div class="container">
          <div class="quick-actions-card animate-slideInRight">
            <div class="qa-header">
              <i class="bi bi-lightning-charge-fill"></i>
              <span>Acciones Rápidas</span>
            </div>
            <div class="qa-buttons">
              <a routerLink="/admin/reservas" class="qa-btn">
                <i class="bi bi-calendar-plus"></i>
                <span>Nueva Reserva</span>
              </a>
              <a routerLink="/admin/habitaciones" class="qa-btn">
                <i class="bi bi-door-open"></i>
                <span>Ver Habitaciones</span>
              </a>
              <a routerLink="/admin/usuarios" class="qa-btn">
                <i class="bi bi-person-plus"></i>
                <span>Añadir Usuario</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .admin-container {
      min-height: 100vh;
      background: linear-gradient(180deg, #F4EFEA 0%, #FAFAFA 100%);
    }

    /* Header Styles */
    .admin-header {
      position: relative;
      overflow: hidden;
      padding-bottom: 4rem;
    }

    .header-bg {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, #2E2E2E 0%, #1a1a1a 50%, #A65E2E 100%);
      background-size: 200% 200%;
      animation: gradientShift 15s ease infinite;
    }

    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    .header-overlay {
      position: absolute;
      inset: 0;
      background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    }

    .header-content {
      position: relative;
      z-index: 2;
    }

    .welcome-badge {
      display: inline-flex;
      align-items: center;
      padding: 0.5rem 1.25rem;
      background: rgba(166, 94, 46, 0.2);
      border: 1px solid rgba(166, 94, 46, 0.3);
      border-radius: 50px;
      color: #E8B896;
      font-size: 0.875rem;
      font-weight: 600;
      letter-spacing: 0.5px;
      backdrop-filter: blur(10px);
    }

    .header-icon {
      font-size: 8rem;
      color: rgba(166, 94, 46, 0.3);
      animation: float 4s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-20px) rotate(10deg); }
    }

    .header-wave {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      overflow: hidden;
      line-height: 0;
    }

    .header-wave svg {
      position: relative;
      display: block;
      width: calc(100% + 1.3px);
      height: 80px;
    }

    .header-wave path {
      fill: #F4EFEA;
    }

    /* Stats Section */
    .stats-section {
      margin-top: -2rem;
      position: relative;
      z-index: 10;
    }

    .stat-card {
      background: white;
      border-radius: 1.25rem;
      padding: 1.5rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
      position: relative;
      overflow: hidden;
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      opacity: 0;
      animation: scaleIn 0.5s ease forwards;
    }

    .stat-card:hover {
      transform: translateY(-5px) scale(1.02);
      box-shadow: 0 20px 50px rgba(166, 94, 46, 0.15);
    }

    .stat-icon {
      width: 60px;
      height: 60px;
      border-radius: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      color: white;
      flex-shrink: 0;
    }

    .stat-content {
      display: flex;
      flex-direction: column;
    }

    .stat-value {
      font-size: 1.75rem;
      font-weight: 700;
      color: #2E2E2E;
      font-family: 'Playfair Display', serif;
    }

    .stat-label {
      font-size: 0.8rem;
      color: #78716C;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .stat-decoration {
      position: absolute;
      right: -20px;
      bottom: -20px;
      width: 100px;
      height: 100px;
      border-radius: 50%;
      background: linear-gradient(135deg, rgba(166, 94, 46, 0.1) 0%, transparent 70%);
    }

    /* Section Header */
    .section-header {
      margin-bottom: 3rem;
    }

    .section-tag {
      display: inline-block;
      padding: 0.4rem 1rem;
      background: linear-gradient(135deg, #A65E2E 0%, #C4784A 100%);
      color: white;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      border-radius: 50px;
      margin-bottom: 1rem;
    }

    .section-title {
      font-family: 'Playfair Display', serif;
      font-size: 2.5rem;
      font-weight: 700;
      color: #2E2E2E;
      margin-bottom: 1rem;
    }

    .section-divider {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
    }

    .section-divider span {
      width: 60px;
      height: 2px;
      background: linear-gradient(90deg, transparent, #A65E2E, transparent);
    }

    .section-divider i {
      color: #A65E2E;
      font-size: 0.625rem;
      animation: pulse 2s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.3); opacity: 0.7; }
    }

    /* Menu Grid */
    .menu-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .menu-card {
      position: relative;
      background: white;
      border-radius: 1.25rem;
      padding: 2rem;
      text-decoration: none;
      overflow: hidden;
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      opacity: 0;
      animation: fadeInUp 0.6s ease forwards;
    }

    .menu-card:hover {
      transform: translateY(-10px) rotateX(5deg);
      box-shadow: 0 30px 60px rgba(166, 94, 46, 0.2);
    }

    .card-glow {
      position: absolute;
      top: -50%;
      right: -50%;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      opacity: 0.1;
      transition: all 0.4s ease;
    }

    .menu-card:hover .card-glow {
      opacity: 0.2;
      transform: scale(1.5);
    }

    .card-content {
      position: relative;
      z-index: 2;
    }

    .icon-wrapper {
      width: 70px;
      height: 70px;
      border-radius: 1.25rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.75rem;
      color: white;
      margin-bottom: 1.25rem;
      transition: all 0.4s ease;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
    }

    .menu-card:hover .icon-wrapper {
      transform: scale(1.1) rotate(-5deg);
    }

    .card-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: #2E2E2E;
      margin-bottom: 0.5rem;
      font-family: 'Playfair Display', serif;
    }

    .card-desc {
      font-size: 0.9rem;
      color: #78716C;
      margin-bottom: 1rem;
      line-height: 1.5;
    }

    .card-arrow {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background: #F4EFEA;
      border-radius: 50%;
      color: #A65E2E;
      transition: all 0.3s ease;
    }

    .menu-card:hover .card-arrow {
      background: #A65E2E;
      color: white;
      transform: translateX(5px);
    }

    .card-border {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: var(--border-color);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.4s ease;
    }

    .menu-card:hover .card-border {
      transform: scaleX(1);
    }

    /* Quick Actions */
    .quick-actions-section {
      padding: 3rem 0 5rem;
    }

    .quick-actions-card {
      background: linear-gradient(135deg, #2E2E2E 0%, #1a1a1a 100%);
      border-radius: 1.5rem;
      padding: 2rem;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
      opacity: 0;
      animation: slideInRight 0.8s ease forwards;
      animation-delay: 0.5s;
    }

    .qa-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      color: white;
      font-size: 1.25rem;
      font-weight: 600;
    }

    .qa-header i {
      color: #E8B896;
      font-size: 1.5rem;
    }

    .qa-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .qa-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      background: rgba(166, 94, 46, 0.2);
      border: 1px solid rgba(166, 94, 46, 0.3);
      border-radius: 50px;
      color: #E8B896;
      text-decoration: none;
      font-weight: 500;
      transition: all 0.3s ease;
    }

    .qa-btn:hover {
      background: #A65E2E;
      border-color: #A65E2E;
      color: white;
      transform: translateY(-3px);
      box-shadow: 0 10px 25px rgba(166, 94, 46, 0.4);
    }

    /* Animations */
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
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

    @keyframes slideInLeft {
      from {
        opacity: 0;
        transform: translateX(-50px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(50px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    /* Responsive */
    @media (max-width: 768px) {
      .header-icon { display: none; }
      .section-title { font-size: 1.75rem; }
      .stat-card { padding: 1rem; }
      .stat-value { font-size: 1.25rem; }
      .menu-card { padding: 1.5rem; }
      .icon-wrapper { width: 55px; height: 55px; font-size: 1.5rem; }
      .quick-actions-card { flex-direction: column; text-align: center; }
      .qa-buttons { justify-content: center; }
    }

    /* Reduced motion */
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
  `]
})
export class AdminDashboardComponent {
    private authService = inject(AuthService);

    currentUser = this.authService.getCurrentUser();

    statsCards = [
        { icon: 'bi-door-open', value: '24', label: 'Habitaciones', gradient: 'linear-gradient(135deg, #A65E2E 0%, #C4784A 100%)' },
        { icon: 'bi-calendar-check', value: '156', label: 'Reservas', gradient: 'linear-gradient(135deg, #4E6B5C 0%, #6A8B7A 100%)' },
        { icon: 'bi-people', value: '89', label: 'Usuarios', gradient: 'linear-gradient(135deg, #2E2E2E 0%, #4A4A4A 100%)' },
        { icon: 'bi-star', value: '4.8', label: 'Rating', gradient: 'linear-gradient(135deg, #C4784A 0%, #D4956E 100%)' }
    ];

    menuItems: AdminMenuItem[] = [
        {
            icon: 'bi-door-open-fill',
            label: 'Habitaciones',
            route: '/admin/habitaciones',
            description: 'Gestione el inventario de habitaciones y su disponibilidad',
            color: 'linear-gradient(135deg, #A65E2E 0%, #C4784A 100%)'
        },
        {
            icon: 'bi-people-fill',
            label: 'Usuarios',
            route: '/admin/usuarios',
            description: 'Administre cuentas de usuarios y permisos del sistema',
            color: 'linear-gradient(135deg, #4E6B5C 0%, #6A8B7A 100%)'
        },
        {
            icon: 'bi-calendar-check-fill',
            label: 'Reservas',
            route: '/admin/reservas',
            description: 'Visualice y gestione todas las reservaciones activas',
            color: 'linear-gradient(135deg, #2E2E2E 0%, #4A4A4A 100%)'
        },
        {
            icon: 'bi-building-fill',
            label: 'Hoteles',
            route: '/admin/hoteles',
            description: 'Configure propiedades y sucursales del hotel',
            color: 'linear-gradient(135deg, #C4784A 0%, #D4956E 100%)'
        },
        {
            icon: 'bi-geo-alt-fill',
            label: 'Ciudades',
            route: '/admin/ciudades',
            description: 'Gestione ubicaciones y zonas de servicio',
            color: 'linear-gradient(135deg, #6A8B7A 0%, #4E6B5C 100%)'
        },
        {
            icon: 'bi-star-fill',
            label: 'Amenidades',
            route: '/admin/amenidades',
            description: 'Administre servicios y comodidades disponibles',
            color: 'linear-gradient(135deg, #D4956E 0%, #A65E2E 100%)'
        },
        {
            icon: 'bi-tags-fill',
            label: 'Tipos de Habitación',
            route: '/admin/tipos-habitacion',
            description: 'Configure categorías y clasificaciones de cuartos',
            color: 'linear-gradient(135deg, #4A4A4A 0%, #2E2E2E 100%)'
        }
    ];
}
