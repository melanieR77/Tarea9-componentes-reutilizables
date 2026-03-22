import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  stats = [
    { value: '27', label: 'Total', isProgress: false },
    { value: '10', label: 'Activos', isProgress: false },
    { value: 'L.2.80', label: 'Balance', isProgress: false }
  ];

  creditCards = [
    { name: 'Tarjeta 1', avatar: 'https://via.placeholder.com/40?text=1' },
    { name: 'Tarjeta 2', avatar: 'https://via.placeholder.com/40?text=2' },
    { name: 'Tarjeta 3', avatar: 'https://via.placeholder.com/40?text=3' }
  ];

  onCardSelected(card: {name: string}) {
    console.log('Tarjeta seleccionada:', card.name);
  }
}