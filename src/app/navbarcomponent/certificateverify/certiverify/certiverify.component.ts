import { Component } from '@angular/core';
import { Router } from '@angular/router';
import lottie from 'lottie-web';
import { Certificate } from 'src/app/models/certificate';
import { CertificateService } from 'src/app/services/certificate.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-certiverify',
  templateUrl: './certiverify.component.html',
  styleUrls: ['./certiverify.component.css']
})
export class CertiverifyComponent {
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
      this.service.getPerformerByEmail(email).subscribe((certificate: Certificate[]) => {
        if (certificate.length === 0) {
          this.performers = [];
          Swal.fire("User not found with this email", "", "error");
        } else {
          this.performers = certificate;
          this.router.navigate(['/certificate'], { state: { performer: certificate[0] } });
        }
      });
    }
  }

  navigateToInternship() {
    this.router.navigate(['/verification']);
  }

  navigateToCertificate() {
    this.router.navigate(['/certi']);
  }
}
