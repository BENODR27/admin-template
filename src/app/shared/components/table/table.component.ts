import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-table',
  standalone:false,
  templateUrl: './table.component.html',
  styleUrl: './table.component.css'
})
export class TableComponent {
  @Input() headers: string[] = []; // Array of table headers
  @Input() fields: string[] = [];  // Array of object fields corresponding to headers
  @Input() rows: any[] = [];       // Data to populate the table
  @Input() customId: any = null;       // Data to populate the table

}
