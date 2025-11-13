import { Component, signal } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // Necesario para usar directivas estándar (aunque @if/@for no lo requieren)

@Component({
  selector: 'app-main',
  standalone: true, // ¡Importante!
  imports: [ChildComponent, RouterLink, CommonModule], 
  templateUrl: './main.component.html',
  styleUrl: './main.component.css'
})
export class MainComponent {
  // Signal para controlar si se muestra el hijo incrustado
  showChildInline = signal<boolean>(false); 

  toggleChild() {
    this.showChildInline.update(current => !current);
  }
}