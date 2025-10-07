import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-scrollbar',
  templateUrl: './scrollbar.component.html',
  styleUrls: ['./scrollbar.component.css']
})
export class ScrollbarComponent {
  @ViewChild('posters') postersElement: ElementRef | undefined;

  posters = [
    { image: '../../assets/placements/Danush (3).png', alt: 'Danush', powerImage: 'assets/placements/power.png' },
    { image: '../../assets/placements/Shoaib (1).png', alt: 'Shoaib', powerImage: 'assets/placements/power.png' },
    { image: '../../assets/placements/Soudamini (1).png', alt: 'Soudamini', powerImage: 'assets/placements/power.png' },
    { image: '../../assets/placements/Ms. Mani Darshini.png', alt: 'Soudamini', powerImage: 'assets/placements/power.png' },
    { image: '../../assets/placements/Ms. Anvitha.png', alt: 'Soudamini', powerImage: 'assets/placements/power.png' },
    { image: '../../assets/placements/Dafia (1).png', alt: 'Soudamini', powerImage: 'assets/placements/power.png' },
    { image: '../../assets/placements/Joyley (1).png', alt: 'Soudamini', powerImage: 'assets/placements/power.png' },
    { image: '../../assets/placements/Shoaib (1).png', alt: 'Shoaib', powerImage: 'assets/placements/power.png' },
    { image: '../../assets/placements/Soudamini (1).png', alt: 'Soudamini', powerImage: 'assets/placements/power.png' },
    { image: '../../assets/placements/Ms. Mani Darshini.png', alt: 'Soudamini', powerImage: 'assets/placements/power.png' },
    { image: '../../assets/placements/Ms. Anvitha.png', alt: 'Soudamini', powerImage: 'assets/placements/power.png' },
    { image: '../../assets/placements/Dafia (1).png', alt: 'Soudamini', powerImage: 'assets/placements/power.png' },
    { image: '../../assets/placements/Joyley (1).png', alt: 'Soudamini', powerImage: 'assets/placements/power.png' },
  ];

  constructor() { }
  ngAfterViewInit(): void {
    if (this.postersElement) {
      const posters = this.postersElement.nativeElement as HTMLElement;
      const clone = posters.cloneNode(true) as HTMLElement;
      posters.appendChild(clone);
    }
  }
}
