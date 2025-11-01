import { Component, Injectable } from '@angular/core'
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-member-payment',
  imports: [  CommonModule],
  templateUrl: './member-payment.component.html',
  styleUrl: './member-payment.component.css'
})
export class MemberPaymentComponent {
  data:any;
  constructor() {
    this.data = [
      { id: 1, employeeCode: '102301', employeeName: 'beno.david',emailId:'beno.david@cf.com',phoneNumber:'13456789' ,status:'Active',paymentStatus:''},
      { id: 1, employeeCode: '102301', employeeName: 'beno.david',emailId:'beno.david@cf.com',phoneNumber:'13456789' ,status:'Active',paymentStatus:''},
      { id: 1, employeeCode: '102301', employeeName: 'beno.david',emailId:'beno.david@cf.com',phoneNumber:'13456789' ,status:'Active',paymentStatus:''},
      { id: 1, employeeCode: '102301', employeeName: 'beno.david',emailId:'beno.david@cf.com',phoneNumber:'13456789' ,status:'Active',paymentStatus:''},

    ];
   }
}
