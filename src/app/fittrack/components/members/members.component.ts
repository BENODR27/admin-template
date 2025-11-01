import { Component, Injectable } from '@angular/core'
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-members',
  imports: [  CommonModule],
  templateUrl: './members.component.html',
  styleUrl: './members.component.css'
})
export class MembersComponent {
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

