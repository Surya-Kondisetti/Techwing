import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-awsandgenai',
  templateUrl: './awsandgenai.component.html',
  styleUrls: ['./awsandgenai.component.css']
})
export class AwsandgenaiComponent {

  constructor(private router: Router) {}

  onclick() {
    console.log('Button clicked!'); // Add this for debugging
    this.router.navigate(['/genai']);
  }
}
