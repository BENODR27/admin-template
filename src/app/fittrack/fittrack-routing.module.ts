import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { RegisterComponent } from './components/register/register.component';
import { MembersComponent } from './components/members/members.component';
import { MemberPaymentComponent } from './components/member-payment/member-payment.component';


const routes: Routes = [
  {
      path: 'welcome',
      component: WelcomeComponent,
      data: { title: 'Welcome - Fit track' },
    },
    {
      path: 'register',
      component: RegisterComponent,
      data: { title: 'Register' },
    },
    {
      path: 'members',
      component: MembersComponent,
      data: { title: 'Members' },
    },
    {
      path: 'members-payments',
      component: MemberPaymentComponent,
      data: { title: 'Members Payment' },
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FittrackRoutingModule { }

