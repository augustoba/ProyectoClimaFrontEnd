import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClimateService } from '../../services/climate';
import { ClimateData } from '../../models/climate-data';

@Component({
  selector: 'app-temperature-analysis',
  imports: [CommonModule, FormsModule],
  templateUrl: './temperature-analysis.html',
  styleUrl: './temperature-analysis.scss'
})
export class TemperatureAnalysisComponent implements OnInit {
  // Temperature range analysis
  tempRangeMin: number = 20;
  tempRangeMax: number = 30;
  allDataForAnalysis: ClimateData[] = [];

  constructor(
    private climateService: ClimateService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAllDataForAnalysis();
  }

  loadAllDataForAnalysis(): void {
    // Load all data for temperature analysis (without pagination)
    this.climateService.getClimateData().subscribe({
      next: (data) => {
        this.allDataForAnalysis = data;
      },
      error: () => {
        this.allDataForAnalysis = [];
      }
    });
  }

  reloadData(): void {
    this.loadAllDataForAnalysis();
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  goToHome(): void {
    this.router.navigate(['/']);
  }

  // Temperature Analysis Methods
  analyzeTemperatures(): void {
    // Trigger change detection by reassigning the array
    this.allDataForAnalysis = [...this.allDataForAnalysis];
  }

  getLowTempData(): ClimateData[] {
    return this.allDataForAnalysis.filter(d => d.temperatura < this.tempRangeMin);
  }

  getNormalTempData(): ClimateData[] {
    return this.allDataForAnalysis.filter(d => 
      d.temperatura >= this.tempRangeMin && d.temperatura <= this.tempRangeMax
    );
  }

  getHighTempData(): ClimateData[] {
    return this.allDataForAnalysis.filter(d => d.temperatura > this.tempRangeMax);
  }

  getLowTempCount(): number {
    return this.getLowTempData().length;
  }

  getNormalTempCount(): number {
    return this.getNormalTempData().length;
  }

  getHighTempCount(): number {
    return this.getHighTempData().length;
  }

  getLowTempAverage(): number {
    const data = this.getLowTempData();
    if (data.length === 0) return 0;
    const sum = data.reduce((acc, d) => acc + d.temperatura, 0);
    return sum / data.length;
  }

  getNormalTempAverage(): number {
    const data = this.getNormalTempData();
    if (data.length === 0) return 0;
    const sum = data.reduce((acc, d) => acc + d.temperatura, 0);
    return sum / data.length;
  }

  getHighTempAverage(): number {
    const data = this.getHighTempData();
    if (data.length === 0) return 0;
    const sum = data.reduce((acc, d) => acc + d.temperatura, 0);
    return sum / data.length;
  }

  getTotalRecords(): number {
    return this.allDataForAnalysis.length;
  }
}
