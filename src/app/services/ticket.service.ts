import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Ticket, Priority, Status } from '../models/ticket';

@Injectable({
  providedIn: 'root',
})
export class TicketService {
  // Use a BehaviorSubject to hold the ticket list and notify subscribers of changes.
  private _tickets = new BehaviorSubject<Ticket[]>([]);

  // Expose the tickets as an Observable for components to subscribe to.
  public readonly tickets$: Observable<Ticket[]> = this._tickets.asObservable();

  private idCounter = 4; // Start counter after initial data

  constructor() {
    // Initialize with some mock data
    const initialTickets: Ticket[] = [
      {
        id: 1,
        title: 'Sample Ticket for Testing',
        description: 'This is a High -level ticket created for testing purposes',
        priority: Priority.High,
        status: Status.Open,
        assignedTo: 'Alice',
        createdDate: new Date(),
      },
      {
        id: 2,
        title: 'Sample Ticket for Testing',
        description: 'This is a Medium level ticket created for testing purposes.',
        priority: Priority.Medium,
        status: Status.InProgress,
        assignedTo: 'Bob',
        createdDate: new Date(),
      },
      {
        id: 3,
        title: 'Sample Ticket for Testing',
        description: 'This is a Low level ticket created for testing purposes.',
        priority: Priority.Low,
        status: Status.Closed,
        assignedTo: 'Charlie',
        createdDate: new Date(),
      },
    ];
    this._tickets.next(initialTickets);
  }

  // Method to add a new ticket
  addTicket(ticket: Omit<Ticket, 'id' | 'createdDate' | 'status'>): void {
    const currentTickets = this._tickets.getValue();
    const newTicket: Ticket = {
      id: this.idCounter++,
      status: Status.Open, // New tickets are always 'Open'
      createdDate: new Date(),
      ...ticket,
    };
    this._tickets.next([...currentTickets, newTicket]);
  }

  // Helper method to get available users for assignment
  getAssignableUsers(): string[] {
    return ['Alice', 'Bob', 'Charlie', 'David', 'Unassigned'];
  }
}