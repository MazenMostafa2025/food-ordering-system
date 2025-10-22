import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { AuthService } from "../../../core/services/auth.service";

@Component({
  selector: "app-register",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: "./register.component.html",
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  name: string = "";
  email: string = "";
  phone: string = "";
  password: string = "";
  confirmPassword: string = "";

  onSubmit(): void {
    if (!this.name || !this.email || !this.phone || !this.password) {
      alert("Please fill in all fields!");
      return;
    }

    if (this.password !== this.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const success = this.authService.register(
      this.name,
      this.email,
      this.password,
      this.phone
    );
    if (success) {
      alert("Registration successful!");
      this.router.navigate(["/menu"]);
    } else {
      alert("Registration failed!");
    }
  }
}
