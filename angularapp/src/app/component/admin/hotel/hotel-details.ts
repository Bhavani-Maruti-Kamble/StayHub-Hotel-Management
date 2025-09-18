import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hotel-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './hotel-details.html',
  styleUrls: ['./hotel-details.css']
})
export class HotelDetailsComponent implements OnInit, AfterViewInit {
room: any;
rateRoom(arg0: any) {
throw new Error('Method not implemented.');
}

  constructor() { }

  ngOnInit(): void {
    // Initialize component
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

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Glitter particles
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      life: number;
      maxLife: number;
    }> = [];

    // Create particles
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

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Create new particles occasionally
      if (Math.random() < 0.1) {
        createParticle();
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life++;
        
        // Fade out over time
        particle.opacity = (1 - particle.life / particle.maxLife) * 0.8;
        
        if (particle.life >= particle.maxLife || particle.opacity <= 0) {
          particles.splice(i, 1);
          continue;
        }

        // Draw particle
        ctx.save();
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      requestAnimationFrame(animate);
    };

    animate();
  }

  private initCarousel(): void {
    // Initialize carousel functionality
    const carousels = document.querySelectorAll('.carousel');
    
    carousels.forEach(carousel => {
      const leftBtn = carousel.querySelector('.scroll-btn.left') as HTMLButtonElement;
      const rightBtn = carousel.querySelector('.scroll-btn.right') as HTMLButtonElement;
      const cards = carousel.querySelector('.cards') as HTMLElement;

      if (leftBtn && rightBtn && cards) {
        leftBtn.addEventListener('click', () => {
          cards.scrollBy({ left: -300, behavior: 'smooth' });
        });

        rightBtn.addEventListener('click', () => {
          cards.scrollBy({ left: 300, behavior: 'smooth' });
        });
      }
    });
  }

  // Heart button functionality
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

  // Search functionality
  onSearch(): void {
    const where = (document.getElementById('where') as HTMLInputElement)?.value;
    const checkin = (document.getElementById('checkin') as HTMLInputElement)?.value;
    const checkout = (document.getElementById('checkout') as HTMLInputElement)?.value;
    const who = (document.getElementById('who') as HTMLInputElement)?.value;

    console.log('Search parameters:', { where, checkin, checkout, who });
    // Implement search logic here
    alert(`Searching for: ${where || 'Any destination'} from ${checkin || 'Any date'} to ${checkout || 'Any date'} for ${who || 'Any number of guests'}`);
  }
}
