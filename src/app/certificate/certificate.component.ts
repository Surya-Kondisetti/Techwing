import { Component, ElementRef, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

// Define the Certificate interface
interface Certificate {
  name: string;
  email: string;
  course: string;
  tecid: string;
  id: string;
}

@Component({
  selector: 'app-certificate',
  templateUrl: './certificate.component.html',
  styleUrls: ['./certificate.component.css']
})
export class CertificateComponent implements OnInit {
  performer!: Certificate;

  constructor(private route: ActivatedRoute, private elementRef: ElementRef) { }

  ngOnInit(): void {
    console.log('CertificateComponent initialized');
    if (history.state.performer) {
      this.performer = history.state.performer;
      console.log('Performer data:', this.performer);
    } else {
      console.error('No performer data found in state.');
      this.performer = { name: '', email: '', course: '', tecid: '', id: '' }; // Initialize with default values
    }
  }

  printSection() {
    const printContent = this.elementRef.nativeElement.querySelector('.print-section');
    const tempContainer = document.createElement('div');
    tempContainer.appendChild(printContent.cloneNode(true));
    document.body.appendChild(tempContainer);
    window.print();
    document.body.removeChild(tempContainer);
  }
}
