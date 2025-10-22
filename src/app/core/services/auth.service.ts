import { Injectable, signal } from "@angular/core";
import { User } from "../models/user.model";

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private currentUser = signal<User | null>(null);
  private isAuthenticated = signal<boolean>(false);

  readonly user = this.currentUser.asReadonly();
  readonly authenticated = this.isAuthenticated.asReadonly();

  login(email: string, password: string): boolean {
    // Mock login - in real app, this would call an API
    const mockUser: User = {
      id: "1",
      name: "John Doe",
      email,
      phone: "+1234567890",
      address: "123 Main St, City, Country",
    };

    this.currentUser.set(mockUser);
    this.isAuthenticated.set(true);
    return true;
  }

  register(
    name: string,
    email: string,
    password: string,
    phone: string
  ): boolean {
    // Mock registration
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      phone,
    };

    this.currentUser.set(newUser);
    this.isAuthenticated.set(true);
    return true;
  }

  logout(): void {
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
  }

  getCurrentUser(): User | null {
    return this.currentUser();
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated();
  }
}
