import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import lottie from 'lottie-web';

@Component({
  selector: 'app-preloading',
  templateUrl: './preloading.component.html',
  styleUrls: ['./preloading.component.css']
})
export class PreloadingComponent implements OnInit, OnDestroy {
  animation: any;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const container = document.getElementById('lottie-container')!;
    const fadeOverlay = document.getElementById('fade-overlay')!;

    this.animation = lottie.loadAnimation({
      container: container,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: '/assets/preloadData.json'
    });

    setTimeout(() => {
      fadeOverlay.classList.add('fade-out');
      setTimeout(() => this.router.navigate(['/welcome']), 1000); // Wait for fade-out transition
    }, 2500); // Delay before starting fade-out
  }

  ngOnDestroy(): void {
    if (this.animation) this.animation.destroy();
  }
}
