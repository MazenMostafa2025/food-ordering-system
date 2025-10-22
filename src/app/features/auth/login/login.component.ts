import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { AuthService } from "../../../core/services/auth.service";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: "./login.component.html",
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  email: string = "";
  password: string = "";

  onSubmit(): void {
    if (!this.email || !this.password) {
      alert("Please fill in all fields!");
      return;
    }

    const success = this.authService.login(this.email, this.password);
    if (success) {
      alert("Login successful!");
      this.router.navigate(["/menu"]);
    } else {
      alert("Login failed!");
    }
  }
}
