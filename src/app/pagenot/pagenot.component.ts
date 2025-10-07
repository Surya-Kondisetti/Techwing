import { Component } from '@angular/core';
import { Router } from '@angular/router';
import lottie from 'lottie-web';
@Component({
  selector: 'app-pagenot',
  templateUrl: './pagenot.component.html',
  styleUrls: ['./pagenot.component.css']
})
export class PagenotComponent {
  animation: any;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const container = document.getElementById('lottie-container') as Element;  // Type assertion
    this.animation = lottie.loadAnimation({
      container: container,  // The container where the animation will render
      renderer: 'svg',  // Use SVG for rendering
      loop: true,  // Animation should loop
      autoplay: true,  // Start animation automatically
      path: '/assets/404.json'  // Path to your Lottie JSON file
    });
  }

  ngOnDestroy(): void {
    // Clean up the animation when the component is destroyed
    if (this.animation) {
      this.animation.destroy();
    }
  }
}
