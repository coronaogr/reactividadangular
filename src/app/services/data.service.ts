import { HttpClient } from '@angular/common/http';
import { Injectable, signal, OnInit, Signal, computed } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService implements OnInit { // Implementamos OnInit
  private readonly API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=5';

  postsSignal = signal<Post[]>([]); 

  // Declaramos la Signal de toSignal, pero la inicializaremos en ngOnInit
  postsToSignal!: Signal<Post[] | undefined>; 
  
  isLoading = signal<boolean>(false);

  // Signal calculada (computed) a partir de otra Signal
  postsCount = computed(() => {
    return this.postsSignal().length;
  });

  constructor(private http: HttpClient) { 
    // No hay lógica aquí
  }

  // Lógica que usa 'this.http' se mueve a ngOnInit
  ngOnInit(): void {
    console.log('DataService inicializado, cargando datos...');
    
    // Inicialización de postsToSignal (usa 'this.http')
    this.postsToSignal = toSignal(
      this.http.get<Post[]>(this.API_URL).pipe(
        map(posts => posts.slice(0, 3))
      )
    ) as Signal<Post[] | undefined>;

    // Llamada manual (usa 'this.http')
    this.fetchDataManually();
  }

  fetchDataManually() {
    this.isLoading.set(true);
    this.http.get<Post[]>(this.API_URL).subscribe({
      next: (data) => {
        this.postsSignal.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error fetching data:', err);
        this.isLoading.set(false);
      }
    });
  }
}