import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-hotel-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './hotel-details.html',
  styleUrls: ['./hotel-details.css']
})
export class HotelDetails implements OnInit, AfterViewInit {
  dashboardOpen = false;
  loggedInUser: User | null = null; // ✅ store logged-in user

  constructor(private router: Router) { }

  toggleDashboard() {
    console.log('Menu clicked'); 
    this.dashboardOpen = !this.dashboardOpen;
  }

  reloadHome(): void {
    const currentUrl = this.router.url;

    const body = document.querySelector('body');
    if (body) {
      body.style.opacity = '0.3';
    }

    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]).then(() => {
        if (body) {
          body.style.transition = 'opacity 0.2s';
          body.style.opacity = '1';
        }
      });
    });
  }

  room: any;

  rateRoom(arg0: any) {
    throw new Error('Method not implemented.');
  }

  ngOnInit(): void {
    // ✅ Fetch logged-in user from localStorage for display
    const userJson = localStorage.getItem('loggedInUser');
    if (userJson) {
      this.loggedInUser = JSON.parse(userJson);
      
    }
  }

  ngAfterViewInit(): void {
    this.initGlitterEffect();
    this.initCarousel();
  }

  private initGlitterEffect(): void {
    const canvas = document.getElementById('glitter-canvas') as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles: Array<{ x: number; y: number; vx: number; vy: number; size: number; opacity: number; life: number; maxLife: number }> = [];

    const createParticle = () => {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.3,
        life: 0,
        maxLife: Math.random() * 200 + 100
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (Math.random() < 0.1) createParticle();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;
        p.opacity = (1 - p.life / p.maxLife) * 0.8;

        if (p.life >= p.maxLife || p.opacity <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      requestAnimationFrame(animate);
    };

    animate();
  }

  private initCarousel(): void {
    const carousels = document.querySelectorAll('.carousel');

    carousels.forEach(carousel => {
      const leftBtn = carousel.querySelector('.scroll-btn.left') as HTMLButtonElement;
      const rightBtn = carousel.querySelector('.scroll-btn.right') as HTMLButtonElement;
      const cards = carousel.querySelector('.cards') as HTMLElement;

      if (leftBtn && rightBtn && cards) {
        leftBtn.addEventListener('click', () => cards.scrollBy({ left: -300, behavior: 'smooth' }));
        rightBtn.addEventListener('click', () => cards.scrollBy({ left: 300, behavior: 'smooth' }));
      }
    });
  }

  toggleHeart(event: Event): void {
    const button = event.target as HTMLElement;
    const heart = button.querySelector('i');

    if (heart) {
      if (heart.classList.contains('fas')) {
        heart.classList.remove('fas');
        heart.classList.add('far');
        button.style.background = 'rgba(255, 255, 255, 0.9)';
      } else {
        heart.classList.remove('far');
        heart.classList.add('fas');
        button.style.background = '#ff6b6b';
      }
    }
  }

  onSearch(): void {
    const where = (document.getElementById('where') as HTMLInputElement)?.value;
    const checkin = (document.getElementById('checkin') as HTMLInputElement)?.value;
    const checkout = (document.getElementById('checkout') as HTMLInputElement)?.value;
    const who = (document.getElementById('who') as HTMLInputElement)?.value;

    console.log('Search parameters:', { where, checkin, checkout, who });
    alert(`Searching for: ${where || 'Any destination'} from ${checkin || 'Any date'} to ${checkout || 'Any date'} for ${who || 'Any number of guests'}`);
  }
}
