import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  template: `
    <div class="contact-container">
      <h1>{{ title }}</h1>
      <form (ngSubmit)="onSubmit()" #contactForm="ngForm">
        <div class="form-group">
          <label for="name">Name:</label>
          <input type="text" id="name" name="name" [(ngModel)]="contact.name" required />
        </div>
        <div class="form-group">
          <label for="email">Email:</label>
          <input type="email" id="email" name="email" [(ngModel)]="contact.email" required />
        </div>
        <div class="form-group">
          <label for="message">Message:</label>
          <textarea id="message" name="message" [(ngModel)]="contact.message" required></textarea>
        </div>
        <button type="submit" [disabled]="!contactForm.form.valid">Send</button>
      </form>
    </div>
  `,
  styles: [
    `
      .contact-container {
        max-width: 600px;
        margin: 0 auto;
        padding: 20px;
        font-family: Arial, sans-serif;
      }
      h1 {
        text-align: center;
        color: #333;
      }
      .form-group {
        margin-bottom: 15px;
      }
      label {
        display: block;
        margin-bottom: 5px;
        font-weight: bold;
      }
      input, textarea {
        width: 100%;
        padding: 8px;
        border: 1px solid #ccc;
        border-radius: 4px;
        font-size: 14px;
      }
      textarea {
        height: 120px;
        resize: vertical;
      }
      button {
        background-color: #007bff;
        color: white;
        padding: 10px 20px;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 16px;
      }
      button:disabled {
        background-color: #ccc;
        cursor: not-allowed;
      }
    `
  ]
})
export class ContactUsComponent {
  title = 'DJ';
  
  contact = {
    name: '',
    email: '',
    message: ''
  };

  onSubmit() {
    console.log('Contact form submitted:', this.contact);
    // Here you would typically send the data to a server
    alert('Thank you for your message!');
    this.contact = { name: '', email: '', message: '' };
  }
}