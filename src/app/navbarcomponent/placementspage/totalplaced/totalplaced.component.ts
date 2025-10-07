import { Component } from '@angular/core';

@Component({
  selector: 'app-totalplaced',
  templateUrl: './totalplaced.component.html',
  styleUrls: ['./totalplaced.component.css']
})
export class TotalplacedComponent {

  placements = [
    {
      src: '../../../../assets/companies/Tech_Mahindra_New_Logo.svg 1.png',
      alt: 'Tech_Mahindra',
      title:'4.5',
      price:"LPA",
      totalprice:'120+'
    },
    {
      src: '../../../../assets/companies/image 12.png',
      alt: 'Tech_Mahindra',
      title:'4.5',
      price:"LPA",
      totalprice:'160+'
    },
    {
      src: '../../../../assets/companies/Capgemini-Logo 2.png',
      alt: 'Tech_Mahindra',
      title:'4-7.5',
      price:"LPA",
      totalprice:'150+'
    },
    {
      src: '../../../../assets/companies/SpringWorks .png',
      alt: 'Tech_Mahindra',
      title:'6-12',
      price:"LPA",
      totalprice:'5+'
    },
    {
      src: '../../../../assets/companies/SpringWorks .png',
      alt: 'Tech_Mahindra',
      title:'6-12',
      price:"LPA",
      totalprice:'5+'
    }
  ]
}
