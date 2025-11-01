import { environment } from '../../shared/environments/environment';

export const AUTH_API_CONSTANTS = {
  API_URL: environment.authApiUrl,
  API_URL_V2: environment.authv2ApiUrl,
  login: '/api/auth/users/login',
  register: '/api/auth/users/register',
  WU_API_URL: environment.WU_API_URL,
  ERROR_LOG: '/api/wu/errorlog',
  LOGIN_AUTH: '/api/wu/auth',

  // Add other endpoints here as needed
};
