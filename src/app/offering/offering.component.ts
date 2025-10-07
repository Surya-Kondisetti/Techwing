import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-offering',
  templateUrl: './offering.component.html',
  styleUrls: ['./offering.component.css']
})
export class OfferingComponent {

  constructor(private route:Router){}

  onsumbit2(){
    this.route.navigate(['/placements'])
  }
  onsumbit1(){
    this.route.navigate(['/certification'])
  }
}
