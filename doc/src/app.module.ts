import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { CreditCardComponent } from './credit-card/credit-card.component';
import { StatCardComponent } from './stat-card/stat-card.component';

@NgModule({
  declarations: [
    AppComponent,
    CreditCardComponent,
    StatCardComponent
  ],
  imports: [BrowserModule],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }