import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BarcodeFormat } from '@zxing/browser';
import { WMS_API_CONSTANTS as WAC } from '../../../constants/wms-api.constants';
import { ApiService } from '../../../../shared/services/api/api.service';
import { AuthService } from '../../../../auth/services/auth.service';
import { NotificationService } from '../../../../shared/services/notification/notification.service';
import { LocalStorageService } from '../../../../shared/services/local-storage/local-storage.service';
import { Store } from '@ngrx/store';
import { selectWarehouses } from '../../../store/warehouse/warehouse.selectors';
import { loadWarehouses } from '../../../store/warehouse/warehouse.actions';
import { StateManagerService } from '../../../services/state-manager/state-manager.service';

@Component({
  selector: 'app-issue-fabric',
  standalone: false,
  templateUrl: './issue-fabric.component.html',
  styleUrl: './issue-fabric.component.css',
})
export class IssueFabricComponent {
  formats: BarcodeFormat[] = [BarcodeFormat.QR_CODE];
  isScannerActive: boolean = false;
  scanFor: string = '';
  dataFetched: boolean = false;
  fabrics: any[] = [];
  inputIssueQty: { [key: string]: number } = {};
  factories: any[] = [];
  warehouses: any[] = [];
  form: FormGroup;
  selectedWarehouseId: string = '';
  selectedWarehouseName: string = '';

  constructor(
    private formBuilder: FormBuilder,
    private apiService: ApiService,
    public authService: AuthService,
    private notificationService: NotificationService,
    private storageService: LocalStorageService,
    private stateManager: StateManagerService
  ) {
    this.form = this.formBuilder.group({
      palletId: [''],
      facility: ['', Validators.required],
      warehouseId: [
        this.storageService.getItem('selectedWarehouse') ?? '',
        Validators.required,
      ],
    });
    this.stateManager.getWarehouses$().subscribe((warehouses) => {
      this.warehouses = warehouses;
      const selectedWarehouse = this.warehouses.find(
        (w) => w.id == this.storageService.getItem('selectedWarehouse')
      );
      this.selectedWarehouseName = selectedWarehouse
        ? selectedWarehouse.wareHouseName
        : '';
    });
  }
  ngOnInit(): void {
    this.fetchAllFactories();
  }
  validateIssueQty(row: any): void {
    if (row.issueQty > row.totalQty) {
      row.issueQty = row.totalQty;
    } else if (row.issueQty < 0) {
      row.issueQty = 0;
    }
  }

  fetchFabricCollections(): void {
    const palletId = this.form.get('palletId')?.value;
    const wareHouseId =
      this.selectedWarehouseId || this.form.get('warehouseId')?.value;
    if (wareHouseId) {
      this.apiService
        .getDatasByFilter(
          `?wareHouseId=${wareHouseId}&status=Quarantine` +
            (palletId ? `&palletId=${palletId}` : ''),
          WAC.API_URL + WAC.FabricCollection
        )
        .subscribe((response) => {
          if (response?.result.length <= 0) {
            // this.notificationService.error('No Results', 'No Data Found!');
            this.dataFetched = false;
            this.fabrics = [];
          } else {
            this.fabrics = response.result;
            this.dataFetched = response.result.length > 0;
          }
        });
    } else {
      this.notificationService.info('Info', 'Select Warehouse');
    }
  }

  toggleScanner(scanFor: string): void {
    console.log(scanFor);
    this.scanFor = scanFor;
    this.isScannerActive = !this.isScannerActive;
  }

  onScanSuccess(data: string): void {
    if (data && this.scanFor == 'palletId') {
      this.form.patchValue({ palletId: data });
    } else {
    }
  }
  onissueFabaricToFactory(
    selectedCollectionId: number,
    data: any,
    currentLotNo: string,
    issuedQty: number,
    OldBalanceQty: number,
    oldIssuedQty: number
  ): void {
    if (this.form.valid) {
      const formData: any = this.form.value;
      console.log('Form Submitted', formData);
      this.inputIssueQty[selectedCollectionId] = 0;
      this.apiService
        .addData(
          {
            fabricCollectionId: selectedCollectionId,
            facility: this.form.get('facility')?.value,
            wareHouseId:
              this.selectedWarehouseId || this.form.get('warehouseId')?.value,
            warehouseName: this.selectedWarehouseName,
            requestedBy: this.storageService.getItem('currentEmpId'),
            issueQty: issuedQty,
            invoiceNo: data?.invoiceNo,
            poNo: data?.poNo,
            shadeLot: data?.shadeLot,
            ocNo: data?.ocNo,
            issuedDate: new Date().toISOString(),
          },
          WAC.API_URL + WAC.IssueFabricFactory
        )
        .subscribe((response) => {
          console.log(response);
          this.notificationService.success(
            'success',
            'Requested Successfully!',
            2000
          );
          // const patchFabricCollectionData =
          //   OldBalanceQty - issuedQty == 0
          //     ? {
          //         balanceQty: OldBalanceQty - issuedQty,
          //         issuedQty: oldIssuedQty + issuedQty,
          //         status: 'Issued',
          //       }
          //     : {
          //         balanceQty: OldBalanceQty - issuedQty,
          //         issuedQty: oldIssuedQty + issuedQty,
          //       };

          // this.apiService
          //   .updateData(
          //     selectedCollectionId,
          //     patchFabricCollectionData,
          //     WAC.API_URL + WAC.FabricCollection
          //   )
          //   .subscribe((response) => {
          //     this.notificationService.success(
          //       'success',
          //       'Issued Successfully!',
          //       2000
          //     );
          //     console.log('API Response', response);

          //     this.fetchFabricCollections();
          //   });
        });
    } else {
      this.notificationService.info(
        'warning',
        'Please select factory to issue',
        2000
      );
    }
  }

  fetchAllFactories() {
    this.apiService.getDatas(WAC.API_URL + WAC.Factory).subscribe({
      next: (response) => {
        this.factories = response.result;

        console.log('Filtered Data:', response.result);
      },
      error: (error) => {
        console.error('Error:', error);
      },
    });
  }

  onWarehouseChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const selectedId = selectElement.value;
    const selectedWarehouse = this.warehouses.find((w) => w.id == selectedId);
    this.selectedWarehouseName = selectedWarehouse
      ? selectedWarehouse.wareHouseName
      : '';
  }
}
