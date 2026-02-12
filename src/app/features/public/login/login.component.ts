import { Component } from '@angular/core';
import { SecurityService } from '../../../core/services/security.service';
import { UserLoginRequest } from '../../../core/models/user.model';
import { FormsModule, NgForm } from '@angular/forms';
// import { JsonPipe } from '@angular/common';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  userLogin:UserLoginRequest = {
    email: '',
    password: ''
  };
  errorMessage: string = '';
  

  // nom: string = '';

  constructor(private securityService: SecurityService,
    // private jsonPipe: JsonPipe,
    private router: Router
  ) { }

  onLogin(formCtrl:NgForm): void {
    if (formCtrl.invalid) {
      this.errorMessage = 'Veuillez remplir tous les champs requis.';
      return;
    }
    // alert("Login attempted: " + JSON.stringify(this.userLogin));
    const loginResult = this.securityService.login(this.userLogin);
    if (loginResult!=null) {
      this.router.navigate(['/private/dash']);
    } 
    }

    isFieldInvalid(formCtrl:NgForm, fieldName: string): boolean {
      const fieldCtrl = formCtrl?.controls[fieldName];
      return !!(fieldCtrl && fieldCtrl.invalid && (fieldCtrl.dirty || fieldCtrl.touched));
    }

}
