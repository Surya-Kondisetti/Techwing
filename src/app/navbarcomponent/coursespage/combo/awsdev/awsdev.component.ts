import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-awsdev',
  templateUrl: './awsdev.component.html',
  styleUrls: ['./awsdev.component.css']
})
export class AwsdevComponent {
  constructor(private route:Router){}
  onsubmit(){
  this.route.navigate(['/awsdev'])
  }
}
