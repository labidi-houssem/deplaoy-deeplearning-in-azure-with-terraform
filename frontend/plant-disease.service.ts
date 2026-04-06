import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PredictionResponse {
  predicted_class: string;
  confidence: number;
  top3: { class: string; confidence: number }[];
}

@Injectable({
  providedIn: 'root'
})
export class PlantDiseaseService {
  private apiUrl = 'http://localhost:8000/predict'; // Change to deployed URL when in production

  constructor(private http: HttpClient) { }

  predictDisease(imageFile: File): Observable<PredictionResponse> {
    const formData = new FormData();
    formData.append('file', imageFile);
    return this.http.post<PredictionResponse>(this.apiUrl, formData);
  }
}
