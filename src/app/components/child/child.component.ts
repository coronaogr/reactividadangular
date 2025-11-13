import { Component, inject } from '@angular/core';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {

  dataService = inject(DataService);

  
  postsManual = this.dataService.postsSignal;
  postsToSignal = this.dataService.postsToSignal;
  isLoading = this.dataService.isLoading;
  postsCount = this.dataService.postsCount; 
}