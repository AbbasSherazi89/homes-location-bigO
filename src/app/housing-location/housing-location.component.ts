import { Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Housinglocation } from "../housinglocation";
import { RouterLink } from "@angular/router";
@Component({
  selector: "app-housing-location",
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="listing">
      <img class="listing-photo" [src]="housingLocation.photo" alt="Exterior photo of {{housingLocation.name}}" />
      <h2 class="liting-heading">{{housingLocation.name}}</h2>
      <p class="listing-location">{{housingLocation.city}}, {{housingLocation.state}}</p>
      <a [routerLink]="['/details',housingLocation.id]">Learn more</a>
    </section>
  `,
  styleUrls: ["./housing-location.component.css"],
})
export class HousingLocationComponent {
  @Input() housingLocation!:Housinglocation;
}
