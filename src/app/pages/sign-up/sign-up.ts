import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

let initialEmailValue = '';
const savedForm = window.localStorage.getItem('saved-login-form');

function passwordMatchValidator(controlName1: string, controlName2: string){
  return (control: AbstractControl) => {
    const val1 = control.get(controlName1)?.value;
    const val2 = control.get(controlName2)?.value;
    if(!val1 || !val2){
      return null;
    }

    if(val1 !== val2){
      return { valuesNotEqual: true};
    }
    return null;

  }
}
if(savedForm){
  const loadedForm = JSON.parse(savedForm);
  initialEmailValue = loadedForm.email;
} 
@Component({
  selector: 'app-sign-up',
  imports: [ReactiveFormsModule, InputTextModule, ButtonModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.scss',
})
export class SignUp {
  private router = inject(Router);
  private authService = inject(AuthService);

  form = new FormGroup({
    email: new FormControl<String | null>(initialEmailValue, {
      validators: [Validators.required, Validators.email]
    }),
    passwords: new FormGroup({
      password: new FormControl<string | null>('', {
        validators: [Validators.required, Validators.minLength(6)]
      }),
      confirmPassword: new FormControl<string | null>('', {
        validators: [Validators.required, Validators.minLength(6)]
      }),
    }, {
      validators: passwordMatchValidator('password', 'confirmPassword')
    })
  });

  get passwordGroup() {
    return this.form.get('passwords');
  }
  get emailIsInvalid(){
    return(this.form.controls.email.touched &&
           this.form.controls.email.invalid &&
           this.form.controls.email.dirty);
  }

  get passwordsDoNotMatch() {
    return this.passwordGroup?.errors?.['valuesNotEqual'] &&
    this.passwordGroup?.dirty;
  }
  
    goToLogin() {
      this.router.navigate(['/login']);
    }

    onSubmit(){
      if (this.form.invalid) return;

      const { email, passwords } = this.form.getRawValue();

      this.authService.signUp(email!, passwords!.password!);
      
      this.router.navigate(['/login']);
    }



}
