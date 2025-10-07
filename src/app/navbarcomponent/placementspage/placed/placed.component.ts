import { Component } from '@angular/core';

@Component({
  selector: 'app-placed',
  templateUrl: './placed.component.html',
  styleUrls: ['./placed.component.css']
})
export class PlacedComponent {
  companies = [
    { name: 'Tech Mahindra', logo: 'assets/tech-mahindra-logo.png', salary: 12, selections: 120 },
    { name: 'Accenture', logo: 'assets/accenture-logo.png', salary: 12, selections: 120 },
    { name: 'Tech Mahindra', logo: 'assets/tech-mahindra-logo.png', salary: 12, selections: 120 },
    { name: 'Accenture', logo: 'assets/accenture-logo.png', salary: 12, selections: 120 },
  ];
}
