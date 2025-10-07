import { Component } from '@angular/core';

@Component({
  selector: 'app-techstart',
  templateUrl: './techstart.component.html',
  styleUrls: ['./techstart.component.css']
})
export class TechstartComponent {

  eventData = [
    {
      title: 'T-Start',
      description: "During the Medha Event in celebration of Engineers' Day, TechWing hosted an engaging stall that introduced attendees to a world of technological possibilities. From Java Full Stack to AWS, Cisco, and Red Hat, we showcased a diverse range of cutting-edge technologies and provided valuable insights into each of these fields.",
      image: '../../assets/events/tstart.jpg'
    }
  ];

  currentIndex = 0;


  prevImage() {
    this.currentIndex =
      this.currentIndex === 0 ? this.eventData.length - 1 : this.currentIndex - 1;
  }


  nextImage() {
    this.currentIndex =
      this.currentIndex === this.eventData.length - 1 ? 0 : this.currentIndex + 1;
  }
}
