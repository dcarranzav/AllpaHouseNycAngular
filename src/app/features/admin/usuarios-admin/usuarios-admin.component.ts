import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../../core/services/auth.service';

interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  idRol: number;
  estado: boolean;
}

@Component({
  selector: 'app-usuarios-admin',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="admin-page">
      <!-- Header -->
      <div class="page-header">
        <div class="header-pattern"></div>
        <div class="container">
          <div class="header-content">
            <a routerLink="/admin" class="back-link animate-fadeIn">
              <i class="bi bi-arrow-left-circle"></i>
              <span>Volver al Panel</span>
            </a>
            <div class="header-title animate-slideInLeft">
              <div class="icon-box">
                <i class="bi bi-people-fill"></i>
              </div>
              <div>
                <h1>Gestión de Usuarios</h1>
                <p>Administre las cuentas de usuario del sistema</p>
              </div>
            </div>
            <button class="btn-add animate-scaleIn" (click)="openCreateModal()">
              <i class="bi bi-plus-lg"></i>
              <span>Nuevo Usuario</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Toast -->
      @if (toast.show) {
        <div class="toast-container">
          <div class="custom-toast" [class.success]="toast.type==='success'" [class.error]="toast.type==='error'">
            <i class="bi" [class.bi-check-circle-fill]="toast.type==='success'" [class.bi-x-circle-fill]="toast.type==='error'"></i>
            <span>{{toast.message}}</span>
          </div>
        </div>
      }

      <div class="container main-content">
        <!-- Filters -->
        <div class="filters-card animate-fadeInUp">
          <div class="filters-header">
            <i class="bi bi-funnel"></i>
            <span>Filtros de Búsqueda</span>
          </div>
          <div class="filters-body">
            <div class="filter-group">
              <label>Buscar</label>
              <div class="search-input">
                <i class="bi bi-search"></i>
                <input type="text" placeholder="Nombre, apellido o correo..." [(ngModel)]="searchTerm" (input)="filterData()">
              </div>
            </div>
            <div class="filter-group">
              <label>Rol</label>
              <select [(ngModel)]="filterRol" (change)="filterData()">
                <option value="">Todos los roles</option>
                <option value="1">Usuario</option>
                <option value="2">Administrador</option>
              </select>
            </div>
            <div class="filter-group">
              <label>Estado</label>
              <select [(ngModel)]="filterStatus" (change)="filterData()">
                <option value="">Todos</option>
                <option value="true">Activo</option>
                <option value="false">Inactivo</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Loading -->
        @if (loading) {
          <div class="loading-state">
            <div class="loader">
              <div class="loader-ring"></div>
              <div class="loader-ring"></div>
              <div class="loader-ring"></div>
            </div>
            <p>Cargando usuarios...</p>
          </div>
        }

        <!-- Users Grid -->
        @if (!loading) {
          <div class="users-grid">
            @for (u of usuariosPaginados; track u.id; let i = $index) {
              <div class="user-card animate-fadeInUp" [style.animation-delay]="(i * 50) + 'ms'">
                <div class="user-avatar" [class.admin]="u.idRol===2">
                  <span>{{u.nombre?.charAt(0)}}{{u.apellido?.charAt(0)}}</span>
                </div>
                <div class="user-info">
                  <h3>{{u.nombre}} {{u.apellido}}</h3>
                  <p class="user-email"><i class="bi bi-envelope"></i> {{u.correo}}</p>
                  <div class="user-badges">
                    <span class="badge-role" [class.admin]="u.idRol===2">
                      <i class="bi" [class.bi-shield-check]="u.idRol===2" [class.bi-person]="u.idRol!==2"></i>
                      {{getRolNombre(u.idRol)}}
                    </span>
                    <span class="badge-status" [class.active]="u.estado" [class.inactive]="!u.estado">
                      <span class="status-dot"></span>
                      {{u.estado ? 'Activo' : 'Inactivo'}}
                    </span>
                  </div>
                </div>
                <div class="user-actions">
                  <button class="action-btn edit" (click)="openEditModal(u)" title="Editar">
                    <i class="bi bi-pencil-square"></i>
                  </button>
                  <button class="action-btn toggle" [class.deactivate]="u.estado" [class.activate]="!u.estado" (click)="toggleEstado(u)" [title]="u.estado ? 'Desactivar' : 'Activar'">
                    <i class="bi" [class.bi-toggle-on]="u.estado" [class.bi-toggle-off]="!u.estado"></i>
                  </button>
                </div>
              </div>
            } @empty {
              <div class="empty-state">
                <div class="empty-icon">
                  <i class="bi bi-person-x"></i>
                </div>
                <h3>No se encontraron usuarios</h3>
                <p>Intente modificar los filtros de búsqueda</p>
              </div>
            }
          </div>

          <!-- Pagination -->
          @if (totalPages > 1) {
            <div class="pagination-wrapper animate-fadeIn">
              <div class="pagination-info">
                Mostrando {{(page-1)*perPage + 1}} - {{Math.min(page*perPage, filteredData.length)}} de {{filteredData.length}} usuarios
              </div>
              <div class="pagination-controls">
                <button class="page-btn" [disabled]="page===1" (click)="changePage(page-1)">
                  <i class="bi bi-chevron-left"></i>
                </button>
                @for (p of getPageRange(); track p) {
                  <button class="page-btn" [class.active]="page===p" (click)="changePage(p)">{{p}}</button>
                }
                <button class="page-btn" [disabled]="page===totalPages" (click)="changePage(page+1)">
                  <i class="bi bi-chevron-right"></i>
                </button>
              </div>
            </div>
          }
        }
      </div>

      <!-- Modal -->
      @if (showModal) {
        <div class="modal-overlay" (click)="closeModal()">
          <div class="modal-container animate-scaleIn" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <div class="modal-icon">
                <i class="bi" [class.bi-person-plus]="!isEditing" [class.bi-person-gear]="isEditing"></i>
              </div>
              <h2>{{isEditing ? 'Editar' : 'Nuevo'}} Usuario</h2>
              <button class="modal-close" (click)="closeModal()">
                <i class="bi bi-x-lg"></i>
              </button>
            </div>
            <div class="modal-body">
              <div class="form-row">
                <div class="form-group">
                  <label><i class="bi bi-person"></i> Nombre</label>
                  <input type="text" [(ngModel)]="formData.nombre" placeholder="Ingrese nombre">
                </div>
                <div class="form-group">
                  <label><i class="bi bi-person"></i> Apellido</label>
                  <input type="text" [(ngModel)]="formData.apellido" placeholder="Ingrese apellido">
                </div>
              </div>
              <div class="form-group">
                <label><i class="bi bi-envelope"></i> Correo Electrónico</label>
                <input type="email" [(ngModel)]="formData.correo" placeholder="correo@ejemplo.com">
              </div>
              @if (!isEditing) {
                <div class="form-group">
                  <label><i class="bi bi-lock"></i> Contraseña</label>
                  <input type="password" [(ngModel)]="formData.clave" placeholder="Ingrese contraseña segura">
                </div>
              }
              <div class="form-row">
                <div class="form-group">
                  <label><i class="bi bi-shield"></i> Rol</label>
                  <select [(ngModel)]="formData.idRol">
                    <option [ngValue]="1">Usuario</option>
                    <option [ngValue]="2">Administrador</option>
                  </select>
                </div>
                <div class="form-group">
                  <label><i class="bi bi-toggle-on"></i> Estado</label>
                  <div class="toggle-switch">
                    <input type="checkbox" id="estadoToggle" [(ngModel)]="formData.estado">
                    <label for="estadoToggle">
                      <span class="toggle-track"></span>
                      <span class="toggle-label">{{formData.estado ? 'Activo' : 'Inactivo'}}</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn-cancel" (click)="closeModal()">Cancelar</button>
              <button class="btn-save" (click)="saveUsuario()" [disabled]="saving">
                <i class="bi" [class.bi-check-lg]="!saving" [class.bi-arrow-repeat]="saving" [class.spin]="saving"></i>
                {{isEditing ? 'Actualizar' : 'Crear'}} Usuario
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .admin-page {
      min-height: 100vh;
      background: linear-gradient(180deg, #F4EFEA 0%, #FAFAFA 100%);
    }

    /* Header */
    .page-header {
      background: linear-gradient(135deg, #2E2E2E 0%, #1a1a1a 100%);
      padding: 2rem 0 3rem;
      position: relative;
      overflow: hidden;
    }

    .header-pattern {
      position: absolute;
      inset: 0;
      background-image: radial-gradient(circle at 20% 50%, rgba(166, 94, 46, 0.15) 0%, transparent 50%),
                        radial-gradient(circle at 80% 50%, rgba(78, 107, 92, 0.1) 0%, transparent 50%);
    }

    .header-content {
      position: relative;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
    }

    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: rgba(255,255,255,0.7);
      text-decoration: none;
      font-size: 0.9rem;
      transition: all 0.3s ease;
      width: 100%;
    }

    .back-link:hover {
      color: #E8B896;
      transform: translateX(-5px);
    }

    .header-title {
      display: flex;
      align-items: center;
      gap: 1.25rem;
    }

    .icon-box {
      width: 70px;
      height: 70px;
      background: linear-gradient(135deg, #A65E2E 0%, #C4784A 100%);
      border-radius: 1.25rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      color: white;
      box-shadow: 0 10px 30px rgba(166, 94, 46, 0.4);
    }

    .header-title h1 {
      color: white;
      font-family: 'Playfair Display', serif;
      font-size: 1.75rem;
      margin: 0;
    }

    .header-title p {
      color: rgba(255,255,255,0.6);
      margin: 0.25rem 0 0;
      font-size: 0.9rem;
    }

    .btn-add {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.875rem 1.5rem;
      background: linear-gradient(135deg, #A65E2E 0%, #C4784A 100%);
      border: none;
      border-radius: 50px;
      color: white;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 8px 25px rgba(166, 94, 46, 0.4);
    }

    .btn-add:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 35px rgba(166, 94, 46, 0.5);
    }

    /* Toast */
    .toast-container {
      position: fixed;
      top: 1.5rem;
      right: 1.5rem;
      z-index: 1100;
    }

    .custom-toast {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1rem 1.5rem;
      border-radius: 1rem;
      color: white;
      font-weight: 500;
      animation: slideInRight 0.3s ease;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
    }

    .custom-toast.success { background: linear-gradient(135deg, #4E6B5C 0%, #3A5245 100%); }
    .custom-toast.error { background: linear-gradient(135deg, #dc3545 0%, #c82333 100%); }

    /* Main Content */
    .main-content {
      margin-top: -1.5rem;
      padding-bottom: 3rem;
      position: relative;
      z-index: 10;
    }

    /* Filters */
    .filters-card {
      background: white;
      border-radius: 1.25rem;
      box-shadow: 0 10px 40px rgba(0,0,0,0.08);
      margin-bottom: 2rem;
      overflow: hidden;
    }

    .filters-header {
      background: linear-gradient(135deg, #F4EFEA 0%, #EDE8E3 100%);
      padding: 1rem 1.5rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      color: #A65E2E;
      font-weight: 600;
      border-bottom: 1px solid rgba(166, 94, 46, 0.1);
    }

    .filters-body {
      padding: 1.5rem;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.25rem;
    }

    .filter-group label {
      display: block;
      font-size: 0.8rem;
      font-weight: 600;
      color: #78716C;
      margin-bottom: 0.5rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .search-input {
      position: relative;
    }

    .search-input i {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: #A65E2E;
    }

    .search-input input {
      width: 100%;
      padding: 0.75rem 1rem 0.75rem 2.75rem;
      border: 2px solid #E7E5E4;
      border-radius: 0.75rem;
      font-size: 0.95rem;
      transition: all 0.3s ease;
    }

    .search-input input:focus {
      outline: none;
      border-color: #A65E2E;
      box-shadow: 0 0 0 4px rgba(166, 94, 46, 0.1);
    }

    .filter-group select {
      width: 100%;
      padding: 0.75rem 1rem;
      border: 2px solid #E7E5E4;
      border-radius: 0.75rem;
      font-size: 0.95rem;
      background: white;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .filter-group select:focus {
      outline: none;
      border-color: #A65E2E;
      box-shadow: 0 0 0 4px rgba(166, 94, 46, 0.1);
    }

    /* Loading */
    .loading-state {
      text-align: center;
      padding: 5rem 2rem;
    }

    .loader {
      position: relative;
      width: 80px;
      height: 80px;
      margin: 0 auto 1.5rem;
    }

    .loader-ring {
      position: absolute;
      inset: 0;
      border: 4px solid transparent;
      border-top-color: #A65E2E;
      border-radius: 50%;
      animation: loaderSpin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
    }

    .loader-ring:nth-child(2) {
      inset: 8px;
      animation-delay: -0.15s;
      border-top-color: #4E6B5C;
    }

    .loader-ring:nth-child(3) {
      inset: 16px;
      animation-delay: -0.3s;
      border-top-color: #C4784A;
    }

    @keyframes loaderSpin {
      to { transform: rotate(360deg); }
    }

    /* Users Grid */
    .users-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.25rem;
    }

    .user-card {
      background: white;
      border-radius: 1.25rem;
      padding: 1.5rem;
      display: flex;
      align-items: center;
      gap: 1.25rem;
      box-shadow: 0 4px 20px rgba(0,0,0,0.06);
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      border: 2px solid transparent;
      opacity: 0;
      animation: fadeInUp 0.5s ease forwards;
    }

    .user-card:hover {
      transform: translateY(-5px) scale(1.02);
      box-shadow: 0 20px 50px rgba(166, 94, 46, 0.15);
      border-color: rgba(166, 94, 46, 0.2);
    }

    .user-avatar {
      width: 60px;
      height: 60px;
      border-radius: 1rem;
      background: linear-gradient(135deg, #E7E5E4 0%, #D6D3D1 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 1.1rem;
      color: #78716C;
      flex-shrink: 0;
      transition: all 0.3s ease;
    }

    .user-avatar.admin {
      background: linear-gradient(135deg, #A65E2E 0%, #C4784A 100%);
      color: white;
    }

    .user-card:hover .user-avatar {
      transform: rotate(-5deg) scale(1.1);
    }

    .user-info {
      flex: 1;
      min-width: 0;
    }

    .user-info h3 {
      font-family: 'Playfair Display', serif;
      font-size: 1.1rem;
      font-weight: 700;
      color: #2E2E2E;
      margin: 0 0 0.25rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .user-email {
      font-size: 0.85rem;
      color: #78716C;
      margin: 0 0 0.75rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .user-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .badge-role, .badge-status {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.3rem 0.75rem;
      border-radius: 50px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .badge-role {
      background: #F4EFEA;
      color: #78716C;
    }

    .badge-role.admin {
      background: linear-gradient(135deg, rgba(166, 94, 46, 0.15) 0%, rgba(196, 120, 74, 0.15) 100%);
      color: #A65E2E;
    }

    .badge-status {
      background: #F4EFEA;
      color: #78716C;
    }

    .badge-status.active {
      background: rgba(78, 107, 92, 0.15);
      color: #4E6B5C;
    }

    .badge-status.inactive {
      background: rgba(220, 53, 69, 0.1);
      color: #dc3545;
    }

    .status-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: currentColor;
    }

    .user-actions {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .action-btn {
      width: 40px;
      height: 40px;
      border-radius: 0.75rem;
      border: none;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 1rem;
    }

    .action-btn.edit {
      background: #F4EFEA;
      color: #A65E2E;
    }

    .action-btn.edit:hover {
      background: #A65E2E;
      color: white;
      transform: scale(1.1);
    }

    .action-btn.toggle.deactivate {
      background: rgba(78, 107, 92, 0.15);
      color: #4E6B5C;
    }

    .action-btn.toggle.activate {
      background: rgba(220, 53, 69, 0.1);
      color: #dc3545;
    }

    .action-btn.toggle:hover {
      transform: scale(1.1);
    }

    /* Empty State */
    .empty-state {
      grid-column: 1 / -1;
      text-align: center;
      padding: 4rem 2rem;
      background: white;
      border-radius: 1.25rem;
    }

    .empty-icon {
      width: 100px;
      height: 100px;
      background: #F4EFEA;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.5rem;
      font-size: 2.5rem;
      color: #A65E2E;
    }

    .empty-state h3 {
      font-family: 'Playfair Display', serif;
      color: #2E2E2E;
      margin-bottom: 0.5rem;
    }

    .empty-state p {
      color: #78716C;
    }

    /* Pagination */
    .pagination-wrapper {
      margin-top: 2rem;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      padding: 1.25rem 1.5rem;
      background: white;
      border-radius: 1rem;
      box-shadow: 0 4px 20px rgba(0,0,0,0.06);
    }

    .pagination-info {
      font-size: 0.9rem;
      color: #78716C;
    }

    .pagination-controls {
      display: flex;
      gap: 0.5rem;
    }

    .page-btn {
      min-width: 40px;
      height: 40px;
      border: 2px solid #E7E5E4;
      background: white;
      border-radius: 0.625rem;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-weight: 600;
      color: #78716C;
      transition: all 0.3s ease;
    }

    .page-btn:hover:not(:disabled) {
      border-color: #A65E2E;
      color: #A65E2E;
    }

    .page-btn.active {
      background: linear-gradient(135deg, #A65E2E 0%, #C4784A 100%);
      border-color: #A65E2E;
      color: white;
    }

    .page-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    /* Modal */
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(5px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1050;
      padding: 1rem;
    }

    .modal-container {
      background: white;
      border-radius: 1.5rem;
      width: 100%;
      max-width: 550px;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 25px 80px rgba(0, 0, 0, 0.3);
    }

    .modal-header {
      background: linear-gradient(135deg, #2E2E2E 0%, #1a1a1a 100%);
      padding: 1.5rem 2rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      position: relative;
    }

    .modal-icon {
      width: 50px;
      height: 50px;
      background: linear-gradient(135deg, #A65E2E 0%, #C4784A 100%);
      border-radius: 0.875rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
      color: white;
    }

    .modal-header h2 {
      color: white;
      font-family: 'Playfair Display', serif;
      font-size: 1.25rem;
      margin: 0;
    }

    .modal-close {
      position: absolute;
      right: 1.5rem;
      top: 50%;
      transform: translateY(-50%);
      width: 36px;
      height: 36px;
      border: none;
      background: rgba(255,255,255,0.1);
      border-radius: 0.5rem;
      color: white;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .modal-close:hover {
      background: rgba(220, 53, 69, 0.8);
    }

    .modal-body {
      padding: 2rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .form-group {
      margin-bottom: 1.25rem;
    }

    .form-group label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.85rem;
      font-weight: 600;
      color: #2E2E2E;
      margin-bottom: 0.5rem;
    }

    .form-group label i {
      color: #A65E2E;
    }

    .form-group input,
    .form-group select {
      width: 100%;
      padding: 0.875rem 1rem;
      border: 2px solid #E7E5E4;
      border-radius: 0.75rem;
      font-size: 0.95rem;
      transition: all 0.3s ease;
    }

    .form-group input:focus,
    .form-group select:focus {
      outline: none;
      border-color: #A65E2E;
      box-shadow: 0 0 0 4px rgba(166, 94, 46, 0.1);
    }

    .toggle-switch {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .toggle-switch input {
      display: none;
    }

    .toggle-switch label {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      cursor: pointer;
    }

    .toggle-track {
      width: 50px;
      height: 28px;
      background: #E7E5E4;
      border-radius: 50px;
      position: relative;
      transition: all 0.3s ease;
    }

    .toggle-track::after {
      content: '';
      position: absolute;
      left: 4px;
      top: 4px;
      width: 20px;
      height: 20px;
      background: white;
      border-radius: 50%;
      transition: all 0.3s ease;
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
    }

    .toggle-switch input:checked + label .toggle-track {
      background: linear-gradient(135deg, #4E6B5C 0%, #6A8B7A 100%);
    }

    .toggle-switch input:checked + label .toggle-track::after {
      left: 26px;
    }

    .toggle-label {
      font-weight: 500;
      color: #78716C;
    }

    .modal-footer {
      padding: 1.25rem 2rem;
      background: #F4EFEA;
      display: flex;
      justify-content: flex-end;
      gap: 1rem;
      border-top: 1px solid rgba(166, 94, 46, 0.1);
    }

    .btn-cancel {
      padding: 0.75rem 1.5rem;
      border: 2px solid #E7E5E4;
      background: white;
      border-radius: 0.75rem;
      font-weight: 600;
      color: #78716C;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-cancel:hover {
      border-color: #dc3545;
      color: #dc3545;
    }

    .btn-save {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      background: linear-gradient(135deg, #A65E2E 0%, #C4784A 100%);
      border: none;
      border-radius: 0.75rem;
      color: white;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-save:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(166, 94, 46, 0.4);
    }

    .btn-save:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .spin {
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    /* Animations */
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes slideInLeft {
      from { opacity: 0; transform: translateX(-30px); }
      to { opacity: 1; transform: translateX(0); }
    }

    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.9); }
      to { opacity: 1; transform: scale(1); }
    }

    @keyframes slideInRight {
      from { opacity: 0; transform: translateX(30px); }
      to { opacity: 1; transform: translateX(0); }
    }

    .animate-fadeIn { animation: fadeIn 0.3s ease; }
    .animate-fadeInUp { animation: fadeInUp 0.5s ease forwards; }
    .animate-slideInLeft { animation: slideInLeft 0.5s ease forwards; }
    .animate-scaleIn { animation: scaleIn 0.4s ease forwards; }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    /* Responsive */
    @media (max-width: 768px) {
      .header-content { flex-direction: column; align-items: stretch; }
      .header-title { flex-direction: column; text-align: center; }
      .icon-box { margin: 0 auto; }
      .btn-add { justify-content: center; }
      .form-row { grid-template-columns: 1fr; }
      .users-grid { grid-template-columns: 1fr; }
      .pagination-wrapper { flex-direction: column; text-align: center; }
    }

    /* Reduced motion */
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
      }
    }
  `]
})
export class UsuariosAdminComponent implements OnInit {
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private apiUrl = environment.usuariosPagosServiceUrl;

  Math = Math;

  usuarios: Usuario[] = []; filteredData: Usuario[] = [];
  loading = true; saving = false;
  searchTerm = ''; filterStatus = ''; filterRol = ''; page = 1; perPage = 12;
  showModal = false; isEditing = false; selectedItem: Usuario | null = null;
  formData: any = { id: 0, nombre: '', apellido: '', correo: '', clave: '', idRol: 1, estado: true };
  toast = { show: false, message: '', type: 'success' as 'success' | 'error' };

  private getAuthHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({ 'Authorization': token ? `Bearer ${token}` : '', 'Content-Type': 'application/json' });
  }

  ngOnInit() { this.loadData(); }

  loadData() {
    this.loading = true;
    this.http.get<Usuario[]>(`${this.apiUrl}/usuarios`, { headers: this.getAuthHeaders() }).subscribe({
      next: data => { this.usuarios = data || []; this.filterData(); this.loading = false; },
      error: () => { this.loading = false; this.showToast('Error al cargar datos', 'error'); }
    });
  }

  filterData() {
    let result = [...this.usuarios];
    if (this.searchTerm) {
      const t = this.searchTerm.toLowerCase();
      result = result.filter(u => u.nombre?.toLowerCase().includes(t) || u.apellido?.toLowerCase().includes(t) || u.correo?.toLowerCase().includes(t));
    }
    if (this.filterStatus !== '') result = result.filter(u => u.estado === (this.filterStatus === 'true'));
    if (this.filterRol !== '') result = result.filter(u => u.idRol === parseInt(this.filterRol, 10));
    this.filteredData = result;
    this.page = 1;
  }

  get usuariosPaginados() { return this.filteredData.slice((this.page - 1) * this.perPage, this.page * this.perPage); }
  get totalPages() { return Math.ceil(this.filteredData.length / this.perPage); }
  changePage(p: number) { if (p >= 1 && p <= this.totalPages) this.page = p; }
  getPageRange(): number[] { const r: number[] = []; for (let i = Math.max(1, this.page - 2); i <= Math.min(this.totalPages, this.page + 2); i++) r.push(i); return r; }

  getRolNombre(id: number) { return id === 2 ? 'Administrador' : 'Usuario'; }

  openCreateModal() {
    this.isEditing = false;
    this.formData = { id: 0, nombre: '', apellido: '', correo: '', clave: '', idRol: 1, estado: true };
    this.showModal = true;
  }
  openEditModal(u: Usuario) { this.isEditing = true; this.selectedItem = u; this.formData = { ...u, clave: '' }; this.showModal = true; }
  closeModal() { this.showModal = false; }

  saveUsuario() {
    if (!this.formData.nombre || !this.formData.correo) { this.showToast('Nombre y correo son requeridos', 'error'); return; }
    if (!this.isEditing && !this.formData.clave) { this.showToast('La contraseña es requerida', 'error'); return; }
    this.saving = true;

    const url = this.isEditing ? `${this.apiUrl}/usuarios/${this.formData.id}` : `${this.apiUrl}/usuarios`;
    const payload = this.isEditing ? { ...this.formData } : this.formData;

    if (this.isEditing && !payload.clave) delete payload.clave;

    (this.isEditing ? this.http.put(url, payload, { headers: this.getAuthHeaders() }) : this.http.post(url, payload, { headers: this.getAuthHeaders() })).subscribe({
      next: () => { this.showToast(this.isEditing ? 'Usuario actualizado correctamente' : 'Usuario creado correctamente', 'success'); this.closeModal(); this.loadData(); this.saving = false; },
      error: () => { this.showToast('Error al guardar los datos', 'error'); this.saving = false; }
    });
  }

  toggleEstado(u: Usuario) {
    const updated = { ...u, estado: !u.estado };
    this.http.put(`${this.apiUrl}/usuarios/${u.id}`, updated, { headers: this.getAuthHeaders() }).subscribe({
      next: () => { this.showToast(`Usuario ${updated.estado ? 'activado' : 'desactivado'} correctamente`, 'success'); this.loadData(); },
      error: () => this.showToast('Error al cambiar estado', 'error')
    });
  }

  showToast(m: string, t: 'success' | 'error') { this.toast = { show: true, message: m, type: t }; setTimeout(() => this.toast.show = false, 3000); }
}
