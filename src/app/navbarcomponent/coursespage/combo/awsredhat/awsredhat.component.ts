import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-awsredhat',
  templateUrl: './awsredhat.component.html',
  styleUrls: ['./awsredhat.component.css']
})
export class AwsredhatComponent {

  constructor(private route:Router){}

  onsubmit(){
    this.route.navigate(['/awsredhat'])
  }
}
