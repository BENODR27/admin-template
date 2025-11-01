import { environment } from '../../shared/environments/environment';

export const WMS_API_CONSTANTS = {
  API_URL: environment.apiUrl,
  sourcingAsnDetail: '/api/SourcingAsnDetail',
  FabricCollection: '/api/FabricCollection',
  IssueFabricFactory: '/api/IssueFabricFactory',
  IssuedFabricInspection: '/api/IssuedFabricInspection',
  Rack: '/api/Rack',
  BayLevelBin: '/api/BayLevelBin',
  WareHouse: '/api/WareHouse',
  Factory: '/api/Factory',
  Bay: '/api/Bay',
  BayLevel: '/api/BayLevel',
  cf: '/api/cf',
  OcReallocationRequest: '/api/OcReallocationRequest',
  // Add other endpoints here as needed
};
