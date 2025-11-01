import { environment } from '../../shared/environments/environment';

export const PMS_API_CONSTANTS = {
  API_URL: environment.PMS_API_URL,
  Departments: '/api/pms/department',
  TaskTypes: '/api/pms/tasktype',
  Tasks: '/api/pms/task',
  TaskDetail: '/api/pms/taskdetail',
  Teams: '/api/pms/team',
  Topics: '/api/pms/topic',
  UserRoles: '/api/pms/userrole',
  Users: '/api/pms/user',

  // Add other endpoints here as needed
};
