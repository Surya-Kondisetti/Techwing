import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import lottie from 'lottie-web';
import { Certificate } from 'src/app/models/certificate';
import { CertificateService } from 'src/app/services/certificate.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-certi',
  templateUrl: './certi.component.html',
  styleUrls: ['./certi.component.css']
})
export class CertiComponent implements OnInit, OnDestroy {
  searchEmail: string = '';
  performers: Certificate[] = [];
  showData: boolean = false;
  animation: any;

  constructor(private service: CertificateService, private router: Router) {}

  ngOnInit(): void {
    const container = document.getElementById('lottie-container') as Element;
    this.animation = lottie.loadAnimation({
      container: container,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: '/assets/certification.json'
    });
  }

  ngOnDestroy(): void {
    if (this.animation) {
      this.animation.destroy();
    }
  }

  showCertificationData(event: Event): void {
    event.preventDefault();
    this.showData = !this.showData;
  }

  fetchPerformerByEmail(email: string) {
    if (email) {
      this.service.getPerformerByEmail(email).subscribe(
        (certificate: Certificate[]) => {
          console.log('Response from service:', certificate);
          if (certificate.length === 0) {
            this.performers = [];
            Swal.fire("User not found with this email", "", "error");
          } else {
            this.performers = certificate;
            this.router.navigate(['/certificate'], { state: { performer: certificate[0] } });
          }
        },
        (error) => {
          console.error('Error fetching performer:', error);
          Swal.fire("An error occurred while fetching the data", "", "error");
        }
      );
    } else {
      Swal.fire("Please enter an email", "", "warning");
    }
  }

  navigateToInternship() {
    this.router.navigate(['/verification']);
  }

  navigateToCertificate() {
    this.router.navigate(['/certi']);
  }
}
