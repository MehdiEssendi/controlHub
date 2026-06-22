import { Injectable, signal } from '@angular/core';
interface User {
    email: string;
    password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  
  private users: User[] = JSON.parse(localStorage.getItem('users') || '[]');  
  isAuthenticated = signal(
    localStorage.getItem('isAuth') === 'true'
  );

  signUp(email: String, password: String){
    const cleanEmail = email?.trim().toLowerCase();
    const cleanPassword = password?.trim();
    
    // Add the new user to the users list
    this.users.push({
      email: cleanEmail,
      password: cleanPassword
    });

    // Save the updated users list to local storage
    localStorage.setItem('users', JSON.stringify(this.users));
  }

}
