import { Component } from '@angular/core';



@Component({
  selector: 'app-about',
 
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],

})
export class AboutComponent {
 cities = ['Penetration Testing', 
  'Attacker Surface Mapping', 
  'EndPoint Security', 
  'SEPT',
   'Adversary Simulations',
   'Lateral Movement Testing',
   ' Social Engineering Attacks'
];
  selectedCity = '';
}
