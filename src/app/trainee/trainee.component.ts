import { Component } from '@angular/core';

@Component({
  selector: 'app-trainee',
  templateUrl: './trainee.component.html',
  styleUrls: ['./trainee.component.css']
})
export class TraineeComponent {
  testimonials = [
    {
      quote: 'Techwing has been an incredible partner in our corporate training journey. Their team of experts tailored the program to our specific needs.',
      companyLogo: '../../assets/companies/SpringWorks .png',
      salary: 12,
      userImage: '../../assets/companies/Student 2 (1).png',
      videoSrc: '../../assets/recordresumes/video/Shoiab VR.mp4'
    },
    {
      quote: 'Techwing has been an incredible partner in our corporate training journey. Their team of experts tailored the program to our specific needs.',
      companyLogo: '../../assets/companies/capgemini.png',
      salary: 7.5,
      userImage: '../../assets/companies/Student 3 (1).png',
      videoSrc: '../../assets/recordresumes/video/Mani.mp4'
    },

    {
      quote: 'Techwing has been an incredible partner in our corporate training journey. Their team of experts tailored the program to our specific needs.',
      companyLogo: '../../assets/companies/capgemini.png',
      salary: 7.5,
      userImage: '../../assets/companies/Student 4 (1).png',
      videoSrc: '../../assets/recordresumes/video/Anvitha Render.mp4'
    },
    {
      quote: 'Techwing has been an incredible partner in our corporate training journey. Their team of experts tailored the program to our specific needs.',
      companyLogo: '../../assets/companies/SpringWorks .png',
      salary: 6,
      userImage: '../../assets/companies/Student 6 (1).png',
      videoSrc: '../../assets/recordresumes/video/joyley.mp4'
    },
    {
      quote: 'Techwing has been an incredible partner in our corporate training journey. Their team of experts tailored the program to our specific needs.',
      companyLogo: '../../assets/companies/SpringWorks .png',
      salary: 6,
      userImage: '../../assets/companies/Student 5 (1).png',
      videoSrc: '../../assets/recordresumes/video/dafia1.mp4'
    }
  ];

  currentIndex = 0;

  get currentTestimonial() {
    return this.testimonials[this.currentIndex];
  }

  changeTestimonial(index: number) {
    this.currentIndex = index;
  }
}
