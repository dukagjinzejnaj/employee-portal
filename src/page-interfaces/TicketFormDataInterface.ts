export interface TicketFormData {
  subject: string;
  category: string;
  priority: string;
}

export interface Ticket extends TicketFormData {
  id: number;
  createdAt: string;
}

export interface FormErrors {
  subject?: string;
  category?: string;
  priority?: string;
}