import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainComponent } from './components/main/main.component';
import { ChildComponent } from './components/child/child.component';

const routes: Routes = [
  // Ruta para el componente principal
  { path: 'main', component: MainComponent },
  
  // Ruta para acceder al componente hijo directamente (navegación)
  { path: 'data', component: ChildComponent },
  
  // Ruta por defecto
  { path: '', redirectTo: '/main', pathMatch: 'full' },
  { path: '**', redirectTo: '/main' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }