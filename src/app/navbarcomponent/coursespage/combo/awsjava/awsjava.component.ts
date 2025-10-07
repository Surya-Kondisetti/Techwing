import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-awsjava',
  templateUrl: './awsjava.component.html',
  styleUrls: ['./awsjava.component.css']
})
export class AwsjavaComponent {
  constructor(private route:Router){}
  onsubmit(){
  this.route.navigate(['/awsjava'])
  }
}
