import { Injectable } from "@angular/core";
import { housingLocationList } from "./data/mockData";
import { Housinglocation } from "./housinglocation";

@Injectable({
  providedIn: "root",
})
export class HousingService {
  protected housingLocationList = housingLocationList;
  constructor() {}

  getAllHousingLocations(): Housinglocation[] {
    return this.housingLocationList;
  }

  getHousingLocationById(id: number): Housinglocation | undefined {
    return this.housingLocationList.find((housingLocation) => {
      housingLocation.id === id;
    });
  }
}
