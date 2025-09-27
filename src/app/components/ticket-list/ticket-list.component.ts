import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable, combineLatest } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { Ticket, Priority } from '../../models/ticket';
import { TicketService } from '../../services/ticket.service';

@Component({
  selector: 'app-ticket-list',
  templateUrl: './ticket-list.component.html',
  styleUrls: ['./ticket-list.component.css'],
})
export class TicketListComponent implements OnInit {
  addTicketForm: FormGroup;
  filterForm: FormGroup;

  // Observables for reactive data flow
  allTickets$: Observable<Ticket[]>;
  filteredTickets$: Observable<Ticket[]>;

  // Data for form dropdowns
  priorities = Object.values(Priority);
  users: string[] = [];

  showAddForm = false;

  constructor(
    private fb: FormBuilder,
    private ticketService: TicketService
  ) {
    // Initialize the form for adding a new ticket
    this.addTicketForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      description: ['', Validators.required],
      priority: [Priority.Medium, Validators.required],
      assignedTo: ['Unassigned', Validators.required],
    });

    // Initialize the form for filtering tickets
    this.filterForm = this.fb.group({
      priority: ['All'],
      assignedTo: ['All'],
    });

    this.allTickets$ = this.ticketService.tickets$;
    this.filteredTickets$ = new Observable<Ticket[]>(); // Will be initialized in ngOnInit
  }

  ngOnInit(): void {
    this.users = this.ticketService.getAssignableUsers();
    
    // Combine the latest values from tickets and filter form changes
    this.filteredTickets$ = combineLatest([
      this.allTickets$,
      this.filterForm.valueChanges.pipe(
        startWith({ priority: 'All', assignedTo: 'All' }) // Emit initial value
      ),
    ]).pipe(
      map(([tickets, filters]) => {
        return tickets.filter(ticket => {
          const priorityMatch = filters.priority === 'All' || ticket.priority === filters.priority;
          const userMatch = filters.assignedTo === 'All' || ticket.assignedTo === filters.assignedTo;
          return priorityMatch && userMatch;
        });
      })
    );
  }

  // Handle form submission to add a new ticket
  onSubmit(): void {
    if (this.addTicketForm.invalid) {
      this.addTicketForm.markAllAsTouched(); // Show validation errors
      return;
    }
    this.ticketService.addTicket(this.addTicketForm.value);
    this.addTicketForm.reset({
      priority: Priority.Medium,
      assignedTo: 'Unassigned',
    });
    this.showAddForm = false; // Hide form after submission
  }
}