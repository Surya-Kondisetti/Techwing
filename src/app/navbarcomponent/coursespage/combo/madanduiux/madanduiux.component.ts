import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-madanduiux',
  templateUrl: './madanduiux.component.html',
  styleUrls: ['./madanduiux.component.css']
})
export class MadanduiuxComponent {
  constructor(private route:Router){}
  onsubmit(){
  this.route.navigate(['/maduiux'])
  }
}
