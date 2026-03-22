import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';

@Component({
  selector: 'app-credit-card',
  templateUrl: './credit-card.component.html',
  styleUrls: ['./credit-card.component.scss']
})
export class CreditCardComponent implements OnChanges {
  @Input() title: string = '';
  @Input() icon: string = '';
  @Input() cards: { name: string; avatar: string }[] = [];
  @Output() cardSelected = new EventEmitter<{name: string}>();

  ngOnChanges() {}

  selectCard(name: string) {
    this.cardSelected.emit({name});
  }
}