import { Component } from '@angular/core';
import { PlantDiseaseComponent } from './plant-disease.component';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PlantDiseaseComponent, HttpClientModule],
  template: `<app-plant-disease></app-plant-disease>`,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'plant-disease-frontend';
}
