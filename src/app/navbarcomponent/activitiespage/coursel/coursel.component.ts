import { Component } from '@angular/core';

@Component({
  selector: 'app-coursel',
  templateUrl: './coursel.component.html',
  styleUrls: ['./coursel.component.css']
})
export class CourselComponent {
  slides = [
    {
      title: ' Industry ',
      highlight: 'Expert Talk ',
      description:
        'Industry Connects and Expert talks are the main line in TECHWING. As we always want to be ahead in the technological ecosystem and strive hard to improve students enhancement and exposure, Industry expert talk was the major focus of TECHWING where we invited tech product specialists from booming industries to give insights to our Technical trainees.Our recent ',
      image: '../../../../assets/events/unreal.jpg',
    },
    {
      title: 'Tech',
      highlight: 'Intro',
      date: '13 June',
      description:
        'simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.',
      image: '../../../../assets/banner/376ad9dd-07bc-48bf-a21d-e615d15b2ae4.jpg',
    }
  ];

  currentSlide = 0;


  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide =
      (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }


  goToSlide(index: number) {
    this.currentSlide = index;
  }
}
