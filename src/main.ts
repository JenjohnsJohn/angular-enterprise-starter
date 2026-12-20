import {Component, signal, computed} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
@Component({
  selector:'app-root', standalone:true,
  template: `<h1>Service queue</h1>
    <p>{{tickets().length}} pending</p>
    @for (ticket of tickets(); track ticket) {
      <button (click)="resolve(ticket)">Resolve {{ticket}}</button>
    } @empty { <p>All caught up</p> }`
})
class App {
  tickets = signal(['Delivery','Invoice','Reservation']);
  resolve(ticket:string){ this.tickets.update(rows=>rows.filter(x=>x!==ticket)); }
}
bootstrapApplication(App).catch(console.error);
