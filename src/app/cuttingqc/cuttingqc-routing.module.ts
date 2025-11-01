import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MarkerComponent } from './components/marker/marker.component';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { MarkercapaComponent } from './components/markercapa/markercapa.component';
import { MarkerreportComponent } from './components/markerreport/markerreport.component';
import { SpreadingcapaComponent } from './components/spreadingcapa/spreadingcapa.component';
import { SpreadingreportComponent } from './components/spreadingreport/spreadingreport.component';
import { SpreadingComponent } from './components/spreading/spreading.component';

const routes: Routes = [
  {
    path: 'welcome',
    component: WelcomeComponent,
    data: { title: 'Welcome - CuttingQC' },
  },
  {
    path: 'marker',
    component: MarkerComponent,
    data: { title: 'Marker - CuttingQC' },
  },
  {
    path: 'marker/capa',
    component: MarkercapaComponent,
    data: { title: 'MarkerCAPA - CuttingQC' },
  },
  {
    path: 'marker/report',
    component: MarkerreportComponent,
    data: { title: 'MarkerReport - CuttingQC' },
  },
  {
    path: 'spreading',
    component: SpreadingComponent,
    data: { title: 'spreading - CuttingQC' },
  },
  {
    path: 'spreading/capa',
    component: SpreadingcapaComponent,
    data: { title: 'spreadingCAPA - CuttingQC' },
  },
  {
    path: 'spreading/report',
    component: SpreadingreportComponent,
    data: { title: 'spreadingReport - CuttingQC' },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CuttingqcRoutingModule {}
