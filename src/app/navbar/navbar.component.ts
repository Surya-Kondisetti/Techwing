import { Component } from '@angular/core';
import { Router } from '@angular/router'; // Import Router to access navigation events
declare var bootstrap: any;
@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  // Constructor to inject the Router service
  constructor(private router: Router) {}

  // Method to close the offcanvas menu when a navigation link is clicked
  closeOffcanvas(): void {
    const offcanvasMenu = document.getElementById('offcanvasNavbar');
    if (offcanvasMenu) {
      const offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvasMenu);
      if (offcanvasInstance) {
        offcanvasInstance.hide();
      }
    }
  }

  // Optional: Listen to route changes and close the offcanvas menu if a route change occurs
  ngOnInit(): void {
    this.router.events.subscribe(() => {
      this.closeOffcanvas(); // Close the offcanvas when the route changes
    });
  }
}
