import { Component } from '@angular/core';
import { PlantDiseaseService, PredictionResponse } from './plant-disease.service';

@Component({
  selector: 'app-plant-disease',
  template: `
    <div>
      <h1>Plant Disease Classifier</h1>
      <input type="file" (change)="onFileSelected($event)" accept="image/*">
      <button (click)="predict()" [disabled]="!selectedFile">Predict</button>
      <div *ngIf="result">
        <h2>Result:</h2>
        <p>Predicted Class: {{ result.predicted_class }}</p>
        <p>Confidence: {{ result.confidence | number:'1.2-2' }}</p>
        <h3>Top 3 Predictions:</h3>
        <ul>
          <li *ngFor="let pred of result.top3">
            {{ pred.class }}: {{ pred.confidence | number:'1.2-2' }}
          </li>
        </ul>
      </div>
    </div>
  `
})
export class PlantDiseaseComponent {
  selectedFile: File | null = null;
  result: PredictionResponse | null = null;

  constructor(private plantDiseaseService: PlantDiseaseService) { }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  predict(): void {
    if (this.selectedFile) {
      this.plantDiseaseService.predictDisease(this.selectedFile).subscribe(
        (response) => {
          this.result = response;
        },
        (error) => {
          console.error('Error:', error);
        }
      );
    }
  }
}
