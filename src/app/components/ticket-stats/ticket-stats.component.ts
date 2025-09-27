import { Component, OnInit } from '@angular/core';
import { TicketService } from '../../services/ticket.service';
import { Status } from '../../models/ticket';

@Component({
  selector: 'app-ticket-stats',
  templateUrl: './ticket-stats.component.html',
  styleUrls: ['./ticket-stats.component.css']
})
export class TicketStatsComponent implements OnInit {
  totalTickets = 0;
  openTickets = 0;
  closedTickets = 0;

  constructor(private ticketService: TicketService) { }

  ngOnInit(): void {
    // BUG: This subscription only runs ONCE when the component loads.
    // It will not react to new tickets being added later.
    this.ticketService.tickets$.subscribe(tickets => {
      this.totalTickets = tickets.length;
      this.openTickets = tickets.filter(t => t.status === Status.Open || t.status === Status.InProgress).length;
      this.closedTickets = tickets.filter(t => t.status === Status.Closed).length;
    });
  }
}