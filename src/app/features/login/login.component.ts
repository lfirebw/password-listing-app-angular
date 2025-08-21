import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ICredentials } from 'src/app/core/models/credentials.model';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  email : string = '';
  password : string = '';
  constructor(
    private auth: AuthService,
    private formBuilder: FormBuilder,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      email: new FormControl('admin@example.com', Validators.required),
      password: new FormControl('123456', Validators.required)
    })
  }
  onSubmit() : void 
  {
    if(this.loginForm == undefined)
      throw "Login Form is undefined";
    const email = this.loginForm.value.email;
    const password = this.loginForm.value.password;
    this.auth.login({
      Email: email, 
      Password: password
    }).subscribe(
      {
        next: (res:ICredentials) =>{
          this.router.navigateByUrl("/dashboard");
        },
        error: err =>{
          console.error("Error submit: ",err);
        }
      }
    );
  }
}
