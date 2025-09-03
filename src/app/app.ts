import { Component, AfterViewInit } from '@angular/core';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import * as L from 'leaflet';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatButtonModule, RouterModule],
  template: `
    <header class="navbar">
      <h1 class="logo">Earth Sense</h1>
      <nav class="nav-links">
        <button mat-button [class.highlighted]="ismainpage" routerLink="/">Home</button>
        <button mat-button routerLink="/Data Dashboard">Dashboard</button>
        <button mat-button routerLink="/Reporting Hub">Report Pollution</button>
        <button mat-button routerLink="/Research & Resources">Resources</button>
        <button mat-button routerLink="/Solutions & Action">Solutions & Action</button>
        <button mat-button routerLink="/About the Project">About</button>
        <button mat-button routerLink="/Feedback">Contact</button>
      </nav>
    </header>
 <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
     integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
     crossorigin=""/>
    <main>
       <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
     integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
     crossorigin=""></script>
      <div class="main-content">
        <h2>EarthSense helps with</h2>
        <div class="dropping-texts">
          <div>Tracking</div>
          <div>Pollution</div>
          <div>Empowering</div>
          <div>Communities</div>
        </div>
      </div>

      <section class="quick-stats">
        <div class="stats-cards">
          <div class="stat-card card-1">
            <p class="stat-number">150+ 📝</p>
            <p class="stat-text">Reports Submitted</p>
          </div>
          <div class="stat-card card-2">
            <p class="stat-number">25+ 💧</p>
            <p class="stat-text">Water Issues Reported</p>
          </div>
          <div class="stat-card card-3">
            <p class="stat-number">60+ 🌱</p>
            <p class="stat-text">Volunteers Registered</p>
          </div>
          <div class="stat-card card-4">
            <p class="stat-number">12+ 🌍</p>
            <p class="stat-text">Communities Impacted</p>
          </div>
        </div>
      </section>

      <div id="map"></div>
      

      <router-outlet></router-outlet>
    </main>
  `,
  styles: [
    `
      @import url('https://fonts.googleapis.com/css?family=Roboto:100,300,400');

      body {
        margin: 0;
        padding: 0;
        font-family: 'Roboto';
        font-size: 36px;
        font-weight: 100;
        color: #fff;
        overflow: hidden;
        text-align: center;
        background: linear-gradient(45deg, #1e7d31, #2a89c2);
        animation: bg 5s linear infinite;
      }

      .navbar {
        background-color: rgba(59, 123, 118, 0.9);
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px 20px;
        border-radius: 0px;
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 10;
      }

      .logo {
        color: white;
        font-size: 2rem;
        font-family: 'Arial', sans-serif;
        margin: 0;
      }

      .nav-links button {
        color: white;
        margin: 0 10px;
        padding: 8px 16px;
        background-color: transparent;
        border: 2px solid transparent;
        transition: background-color 0.3s, border-color 0.3s;
      }

      .nav-links button:hover {
        background-color: #81c784;
        border-color: #81c784;
      }

      .highlighted {
        background-color: #388e3c;
        color: white;
        border-radius: 4px;
        transition: background-color 0.3s ease;
      }

      .highlighted:hover {
        background-color: #2c6e2f;
      }

      @media screen and (max-width: 768px) {
        .navbar {
          flex-direction: column;
          align-items: flex-start;
        }

        .nav-links {
          display: flex;
          flex-direction: column;
          width: 100%;
        }

        .nav-links button {
          width: 100%;
          text-align: left;
        }
      }

      .main-content {
        padding-top: 120px;
        font-size: 1.5rem;
        color: white;
        text-align: center;
        margin: 20px;
      }

      .quick-stats {
        margin-top: 30px;
        padding: 20px;
        text-align: center;
        max-width: 90%;
        margin-left: auto;
        margin-right: auto;
      }

      .quick-stats-heading {
        font-size: 1.8rem;
        font-weight: bold;
        margin-bottom: 20px;
        color: white;
      }

      .stats-cards {
        display: flex;
        justify-content: space-around;
        gap: 20px;
      }

      .stat-card {
        padding: 20px;
        border-radius: 12px;
        color: white;
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        transition: transform 0.3s ease;
        width: 200px;
        text-align: center;
      }

      .stat-card:hover {
        transform: translateY(-10px);
      }

      .stat-number {
        font-size: 2rem;
        font-weight: bold;
      }

      .stat-text {
        font-size: 1rem;
        margin-top: 10px;
        color: #ddd;
      }

      .card-1 {
        background: linear-gradient(135deg, #ff7cb2, #ff5f6d);
      }
      .card-2 {
        background: linear-gradient(135deg, #6a82fb, #fc5c7d);
      }
      .card-3 {
        background: linear-gradient(135deg, #36d1dc, #5b86e5);
      }
      .card-4 {
        background: linear-gradient(135deg, #ff9a8b, #ff6a88);
      }

  
      #map {
     height: 150px;
     width: 150px;
     margin-left: 95px;
     margin-right: 20px;
     }
    `,
  ],
})
export class App implements AfterViewInit {
  ismainpage: boolean = false;

  constructor(private router: Router, private route: ActivatedRoute) {
    this.router.events.subscribe(() => {
      this.ismainpage = this.router.url === '/';
    });
  }

ngAfterViewInit(): void {
  const map = L.map('map').setView([51.505, -0.09], 3);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
   attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19
  }).addTo(map);


  requestAnimationFrame(() => {
    map.invalidateSize();
  });
}
}