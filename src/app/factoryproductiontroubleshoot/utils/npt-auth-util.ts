import { AuthService } from '../../auth/services/auth.service';
import { LocalStorageService } from '../../shared/services/local-storage/local-storage.service';

export function getCusQuery(
  authService: AuthService,
  storage: LocalStorageService
): string {
  if (authService.hasRole('NPT-MASTER-ADMIN-ROLE')) {
    return '';
  } else if (authService.hasRole('NPT-IE-MANAGER-ROLE')) {
    return `?ieManagerId=${storage.getItem('currentEmpId')}`;
  } else if (authService.hasRole('NPT-IE-EXECUTIVE-ROLE')) {
    return `?ieExecutiveId=${storage.getItem('currentEmpId')}`;
  }
  return '';
}
