import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-jfsuiux',
  templateUrl: './jfsuiux.component.html',
  styleUrls: ['./jfsuiux.component.css']
})
export class JfsuiuxComponent {
  constructor(private route:Router){}
  onsubmit(){
  this.route.navigate(['/jfsuiux'])
  }
}
