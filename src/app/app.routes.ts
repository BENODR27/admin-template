import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './shared/layouts/auth-layout/auth-layout.component';
import { WmsLayoutComponent } from './shared/layouts/wms-layout/wms-layout.component';
import { AdminLayoutComponent } from './shared/layouts/admin-layout/admin-layout.component';
import { MainLayoutComponent } from './shared/layouts/main-layout/main-layout.component';
import { ApplicationsComponent } from './shared/components/applications/applications.component';

export const routes: Routes = [
  {
    path: 'wms',
    component: MainLayoutComponent,
    loadChildren: () =>
      import('./warehousemanagement/warehousemanagement.module').then(
        (m) => m.WarehousemanagementModule
      ),
  },
  {
    path: 'fpt',
    component: MainLayoutComponent,
    loadChildren: () =>
      import(
        './factoryproductiontroubleshoot/factoryproductiontroubleshoot.module'
      ).then((m) => m.FactoryproductiontroubleshootModule),
  },
  {
    path: 'tt',
    component: MainLayoutComponent,
    loadChildren: () =>
      import('./techticket/techticket.module').then((m) => m.TechticketModule),
  },
  {
    path: 'fr',
    loadChildren: () =>
      import('./fabricrelaxation/fabricrelaxation.module').then(
        (m) => m.FabricrelaxationModule
      ),
  },
  {
    path: 'auth',
    component: AuthLayoutComponent,
    loadChildren: () => import('./auth/auth.module').then((m) => m.AuthModule),
  },
  {
    path: 'admin',
    component: MainLayoutComponent,
    loadChildren: () =>
      import('./admin/admin.module').then((m) => m.AdminModule),
  },
  {
    path: 'adminv2',
    component: MainLayoutComponent,
    loadChildren: () =>
      import('./adminv2/admin.module').then((m) => m.AdminModule),
  },
  {
    path: 'cqc',
    component: MainLayoutComponent,
    loadChildren: () =>
      import('./cuttingqc/cuttingqc.module').then((m) => m.CuttingqcModule),
  },
  {
    path: 'pms',
    component: MainLayoutComponent,
    loadChildren: () => import('./pms/pms.module').then((m) => m.PmsModule),
  },
  {
    path: 'audit-pro',
    component: MainLayoutComponent,
    loadChildren: () =>
      import('./audit-pro/audit-pro.module').then((m) => m.AuditProModule),
  },
  {
    path: 'fittrack',
    component: MainLayoutComponent,
    loadChildren: () =>
      import('./fittrack/fittrack.module').then((m) => m.FittrackModule),
  },
  { path: '**', redirectTo: 'auth/login' },
];
