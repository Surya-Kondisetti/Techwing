import { Component } from '@angular/core';

@Component({
  selector: 'app-certificate',
  templateUrl: './certificate.component.html',
  styleUrls: ['./certificate.component.css']
})
export class CertificateComponent {
  offerings = [
    { name: 'IT Specialist Java', image: '../../../../assets/certifications/ITS-Badges_Java_1200px.png' },
    { name: 'IT Specialist JavaScript', image: '../../../../assets/certifications/ITS-Badges_JavaScript_1200px.png' },
    { name: 'IT Specialist Python', image: '../../../../assets/certifications/ITS-Badges_Python_1200px.png' },
    { name: 'IT Specialist HTML & CSS', image: '../../../../assets/certifications/ITS-Badges_HTML-and-CSS_1200px.png' },
    { name: 'Microsoft Azure Fundamentals', image: '../../../../assets/certifications/Layer 75.png' },
    { name: 'Google Cloud Certified Architect', image: '../../../../assets/certifications/Layer 78.png' },
    { name: 'AWS Cloud Practitioner', image: '../../../../assets/certifications/Layer 72.png' },
    { name: 'AWS Solution Architect', image: '../../../../assets/certifications/Layer 73.png' },
    { name: 'CompTIA Certified CE', image: '../../../../assets/certifications/Layer 76.png' },
    { name: 'Oracle Foundations Associate', image: '../../../../assets/certifications/Layer 79.png' },
    { name: 'Cisco Certified CCNA', image: '../../../../assets/certifications/Layer 74.png' }
  ];
}
