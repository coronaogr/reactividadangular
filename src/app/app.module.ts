import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MainComponent } from './components/main/main.component'; // Importar MainComponent

@NgModule({
  declarations: [
    AppComponent, // AppComponent es típicamente el único componente NO Standalone
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule, // Necesario para que el servicio pueda inyectar HttpClient
    MainComponent // Se importa aquí porque es un componente Standalone que se utiliza
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }