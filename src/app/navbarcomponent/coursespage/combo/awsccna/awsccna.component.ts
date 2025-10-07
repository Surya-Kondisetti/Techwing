import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-awsccna',
  templateUrl: './awsccna.component.html',
  styleUrls: ['./awsccna.component.css']
})
export class AwsccnaComponent {

  constructor(private route:Router){}
  onsubmit(){
  this.route.navigate(['/awsccna'])
  }
}
