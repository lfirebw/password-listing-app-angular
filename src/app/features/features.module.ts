import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FeaturesRoutingModule } from './features-routing.module';
import { LoginComponent } from './login/login.component';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProfileComponent } from './profile/profile.component';
import { CreateElementComponent } from './elements/create-element/create-element.component';
import { EditElementComponent } from './elements/edit-element/edit-element.component';
import { ListElementComponent } from './elements/list-element/list-element.component';


@NgModule({
  declarations: [
    LoginComponent,
    ForgetPasswordComponent,
    DashboardComponent,
    ProfileComponent,
    CreateElementComponent,
    EditElementComponent,
    ListElementComponent
  ],
  imports: [
    CommonModule,
    FeaturesRoutingModule
  ]
})
export class FeaturesModule { }
