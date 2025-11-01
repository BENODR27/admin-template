import { environment } from '../../shared/environments/environment';

export const AUDIT_PRO_API_CONSTANTS = {
  API_URL: environment.AUDIT_PRO_API_URL + '/api/au',

  // 6S Audit
  AU6SAuditCorrectiveAction: '/AU6SAuditCorrectiveActionRouter',
  AU6SAuditFinding: '/AU6SAuditFindingRouter',
  AU6SAudit: '/AU6SAuditRouter',
  AU6SAuditSchedule: '/AU6SAuditScheduleRouter',

  // Admin
  AUDepartment: '/AUDepartmentRouter',
  AUFacility: '/AUFacilityRouter',
  AUShift: '/AUShiftRouter',
  AUSubLocation: '/AUSubLocationRouter',
  AUUserMapping: '/AUUserMappingRouter',
  AULine: '/AULineRouter',

  // Library
  AULibraryCategory: '/AULibraryCategoryRouter',
  AULibrarySection: '/AULibrarySectionRouter',

  // Location
  AULocation: '/AULocationRouter',

  // Questions
  AUQuestionGroupLocationMapper: '/AUQuestionGroupLocationMapperRouter',
  AUQuestionGroup: '/AUQuestionGroupRouter',
  AUQuestion: '/AUQuestionRouter',

  // Red Tag Audit
  AURedTagAuditCorrectiveAction: '/AURedTagAuditCorrectiveActionRouter',
  AURedTagAuditFinding: '/AURedTagAuditFindingRouter',
  AURedTagAudit: '/AURedTagAuditRouter',
  AURedTagAuditSchedule: '/AURedTagAuditScheduleRouter',
};
