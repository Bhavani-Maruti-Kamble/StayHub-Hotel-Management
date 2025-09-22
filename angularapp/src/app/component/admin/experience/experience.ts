import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-experiences',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrls: ['./experience.css']
})
export class Experience implements OnInit, AfterViewInit {

  constructor(private router: Router) { }

  reloadHome(): void {
    const currentUrl = this.router.url;
    const body = document.querySelector('body');
    if (body) body.style.opacity = '0.3';

    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]).then(() => {
        if (body) {
          body.style.transition = 'opacity 0.2s';
          body.style.opacity = '1';
        }
      });
    });
  }

  toggleHeart(event: Event): void {
    const button = event.target as HTMLElement;
    const heart = button.querySelector('i');
    if (!heart) return;

    if (heart.classList.contains('fas')) {
      heart.classList.replace('fas', 'far');
      button.style.background = 'rgba(255, 255, 255, 0.9)';
    } else {
      heart.classList.replace('far', 'fas');
      button.style.background = '#ff6b6b';
    }
  }

  onSearch(): void {
    const where = (document.getElementById('where') as HTMLInputElement)?.value;
    const when = (document.getElementById('when') as HTMLInputElement)?.value;
    const who = (document.getElementById('who') as HTMLInputElement)?.value;
    alert(`Searching for experiences in ${where || 'any location'} on ${when || 'any date'} for ${who || 'any number of people'}`);
  }

  ngOnInit(): void { }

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

    const particles: any[] = [];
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
        p.x += p.vx; p.y += p.vy; p.life++;
        p.opacity = (1 - p.life / p.maxLife) * 0.8;
        if (p.life >= p.maxLife || p.opacity <= 0) { particles.splice(i, 1); continue; }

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
}
