import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="header">
      <h1>{{ title }}</h1>
    </header> 
  `,
  styles: [`
    .header {
      background-color: #4aa74a99;  /* Semi-transparent green */
      color: white;
      padding: 1.5rem 2rem;  /* Add more padding for a bigger, more comfortable header */
      text-align: center;
      border-radius: 20px;  /* Makes the corners round */
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);  /* Adds a soft shadow to create depth */
      border: 2px solid #10140ec3;  /* Green outline */
      max-width: 90%;  /* Limits the width */
      margin: 1rem auto;  /* Centers it with some space around */
    }

    h1 {
      font-size: 2rem;  /* Adjusts the size of the title */
      margin: 0;  /* Removes any default margin */
      font-family: 'Arial', sans-serif;  /* Adjusts font family */
    }
  `]
})
export class Header {
  title = 'Earth Sense';
}
