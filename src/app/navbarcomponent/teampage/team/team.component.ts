import { Component } from '@angular/core';

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamComponent {
  teamsmembers = [
    {
      src: '../../../../assets/team/Shiva 2.png',
      alt: 'Shankar',
      name: 'Siva Shankar Mahadev',
      role: 'HR - TechOps',
    },
    {
      src: '../../../../assets/team/Surya 1.png',
      alt: 'Surya',
      name: 'Surya Narayana Murthy',
      role: 'Developer',
    },
    {
      src: '../../../../assets/team/prasad (2).png',
      alt: 'Prasad',
      name: 'Durga Prasad S',
      role: 'Designer',
    },
    {
      src: '../../../../assets/team/Harsha 1 (1).png',
      alt: 'Harsha',
      name: 'Harsha Sai Kiran',
      role: 'App Developer',
    }
  ]
}
