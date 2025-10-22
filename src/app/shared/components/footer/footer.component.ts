import { Component } from "@angular/core";

@Component({
  selector: "app-footer",
  standalone: true,
  template: `
    <footer
      style="background: #333; color: white; padding: 20px; text-align: center; margin-top: auto;"
    >
      <p>&copy; 2025 Food Ordering System. All rights reserved.</p>
    </footer>
  `,
})
export class FooterComponent {}
