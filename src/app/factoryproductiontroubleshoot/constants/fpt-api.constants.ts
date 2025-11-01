import { environment } from '../../shared/environments/environment';

export const FPT_API_CONSTANTS = {
  API_URL: environment.FPT_API_URL,
  CHALLENGE: '/api/fpt/challenge',
  NPT: '/api/fpt/npt',
  NPTUSER: '/api/fpt/nptuser',
  NPTMETADATA: '/api/fpt/nptmetadata',
  NPTIEMANAGER: '/api/fpt/nptiemanager',
  NPTIEEXECUTIVE: '/api/fpt/nptieexecutive',

  PRODUCTIONPLAN: '/api/fpt/productionplan',
  cf: '/api/fpt/cf',
  AUTH: '/api/fpt/auth',
  // Add other endpoints here as needed
  departments: [
    'Mechanical',
    'Production',
    'Technical',
    'Quality',
    'Cutting',
    'Store - Fabric',
    'Store - Trims',
    'Embellishment',
    'Washing',
    'Planning',
    'HR',
    'IE',
    'Packing',
    'Management',
    'CBD',
    'Natural Disaster',
    'IT',
    'Sampling',
    'Sourcing',
  ],
};
