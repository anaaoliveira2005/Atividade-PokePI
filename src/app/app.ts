import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonService } from './services/pokemon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule], // 👈 ESSA LINHA RESOLVE
  templateUrl: './app.html'
})
export class AppComponent {
  pokemons: any[] = [];

  constructor(private pokemonService: PokemonService) {
    this.pokemonService.getPokemons().subscribe(res => {
      this.pokemons = res.results;
    });
  }

  extrairId(url: string): string {
    const partes = url.split('/');
    return partes[partes.length - 2];
  }
}