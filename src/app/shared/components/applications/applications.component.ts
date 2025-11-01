import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  trigger,
  transition,
  style,
  animate,
  state,
} from '@angular/animations';
import { SharedServiceService } from '../../services/shared-service/shared-service.service';
import { AuthService } from '../../../auth/services/auth.service';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api/api.service';
import { LocalStorageService } from '../../services/local-storage/local-storage.service';
import { S_CONSTANTS as SC } from '../../constants/s-constants';

@Component({
  selector: 'app-applications',
  imports: [CommonModule],
  templateUrl: './applications.component.html',
  styleUrl: './applications.component.css',
  animations: [
    trigger('cardAnim', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px) scale(0.95)' }),
        animate(
          '400ms cubic-bezier(.35,0,.25,1)',
          style({ opacity: 1, transform: 'none' })
        ),
      ]),
      state('hover', style({ transform: 'scale(1.05)' })),
      state('normal', style({ transform: 'scale(1)' })),
      transition('normal <=> hover', animate('200ms ease-in-out')),
    ]),
  ],
})
export class ApplicationsComponent {
  applications = [
    { id: 1, name: 'WMS', icon: 'bi-sign-railroad-fill', permission: 'wms' },
    {
      id: 2,
      name: 'Troubleshoot',
      icon: 'bi-app-indicator',
      permission: 'fpt',
    },

    { id: 3, name: 'TechTicket', icon: 'bi-bug', permission: 'TT-CREATE' },
    { id: 4, name: 'cuttingQC', icon: 'bi-gear', permission: 'CQC' },
    { id: 4, name: 'WorkVault', icon: 'bi-building', permission: 'PMS-APP' },
    {
      id: 5,
      name: 'NPT',
      icon: 'bi-app-indicator',
      permission: 'NPT-APP',
    },
    {
      id: 6,
      name: 'Audit-PRO',
      icon: 'bi-search',
      permission: 'Audit-PRO-APP',
    },
    {
      id: 7,
      name: 'Fit Track',
      icon: 'bi-person-walking',
      permission: 'FITTRACK-APP',
    },
  ];

  cardStates: { [key: string]: 'normal' | 'hover' } = {};

  constructor(
    private sharedService: SharedServiceService,
    public authService: AuthService,
    private router: Router,
    private apiService: ApiService,
    private storage: LocalStorageService
  ) {
    this.sharedService.updateNavbarItems([]);
    const allowedApps = this.applications.filter((app) =>
      this.authService.hasPermission(app?.permission)
    );

    const allowedCount = allowedApps.length;
    let singlePermissionName: string | null = null;

    // if (allowedCount === 1) {
    //   singlePermissionName = allowedApps[0]?.name;
    //   this.onApplicationClick(singlePermissionName);
    // }

    // console.log('Count with permission:', allowedCount);
  }

  // Update navbar/sidebar items when application is clicked
  onApplicationClick(appName: string): void {
    const jordanTime = new Date();

    this.apiService
      .addData(
        {
          name: appName,
          empCode: this.storage.getItem('currentEmpId'),
          facilty: this.storage.getItem('selectedFacility') ?? null,
          createdAt: jordanTime,
        },
        SC.WU_API_URL + SC.LOG
      )
      .subscribe((response) => {
        let navbarItems: any = [];
        let landingRoute = '';
        switch (appName) {
          case 'superadmin':
            navbarItems = [
              {
                icon: 'bi-exclamation-circle',
                link: '/admin/error/logs',
                label: 'Error Logs',
                permission: 'admin-logs',
              },
              {
                icon: 'bi-tools',
                link: '/admin/webutil',
                label: 'WebUtil',
                permission: 'admin-user',
              },
              {
                icon: 'bi-tools',
                link: '/admin/theme',
                label: 'Theme',
                permission: 'admin-user',
              },
              {
                icon: 'bi-tools',
                link: '/admin/user',
                label: 'User',
                permission: 'admin-user',
              },
              {
                icon: 'bi-tools',
                link: '/admin/role',
                label: 'Role',
                permission: 'admin-role',
              },
              {
                icon: 'bi-tools',
                link: '/admin/permission',
                label: 'Permission',
                permission: 'admin-permission',
              },
            ];
            landingRoute = '/admin/welcome';
            break;
          case 'superadminv2':
            navbarItems = [
              {
                icon: 'bi-exclamation-circle',
                link: '/adminv2/error/logs',
                label: 'Error Logs',
                permission: 'admin-logs',
              },
              {
                icon: 'bi-tools',
                link: '/adminv2/webutil',
                label: 'WebUtil',
                permission: 'admin-user',
              },
              {
                icon: 'bi-tools',
                link: '/adminv2/theme',
                label: 'Theme',
                permission: 'admin-user',
              },
              {
                icon: 'bi-tools',
                link: '/adminv2/user',
                label: 'User',
                permission: 'admin-user',
              },
              {
                icon: 'bi-tools',
                link: '/adminv2/role',
                label: 'Role',
                permission: 'admin-role',
              },
              {
                icon: 'bi-tools',
                link: '/adminv2/permission',
                label: 'Permission',
                permission: 'admin-permission',
              },
            ];
            landingRoute = '/adminv2/welcome';
            break;
          case 'WMS':
            navbarItems = [
              {
                icon: 'bi-house',
                link: '/wms/welcome',
                label: 'Welcome',
                permission: 'wms',
              },
              {
                icon: 'bi-list-ul',
                link: '/wms/dashboard',
                label: 'WMS Dashboard',
                permission: 'wms-dashboard',
              },
              {
                icon: 'bi-diagram-2',
                link: '/wms/fabric-roll-control',
                label: 'Fabric Roll Control',
                permission: 'Fabric-roll-control',
              },
              {
                icon: 'bi-file-earmark-bar-graph',
                link: '/wms/generateSourcingAsnReport',
                label: 'Sourcing ASN Report',
                permission: 'view_sourcing_asn_report',
              },
              {
                icon: 'bi-printer',
                link: '/wms/printSourcingAsnReport',
                label: 'Print ASN Report',
                permission: 'print_sourcing_asn_report',
              },
              {
                icon: 'bi-box-arrow-in-down',
                link: '/wms/fabric/receive',
                label: 'Receive Fabric',
                permission: 'view_receive_fabric',
              },
              {
                icon: 'bi-box-seam',
                link: '/wms/fabric/received',
                label: 'Received Fabric',
                permission: 'view_received_fabric',
              },
              {
                icon: 'bi-search',
                link: '/wms/fabric/finder',
                label: 'Fabric Finder',
                permission: 'view_fabric_finder',
              },
              {
                icon: 'bi-grid',
                link: '/wms/allocate/bin',
                label: 'Allocate Bin',
                permission: 'view_allocate_bin',
              },
              {
                icon: 'bi-arrow-bar-up',
                link: '/wms/allocate/toinspection',
                label: 'Allocate To Inspection',
                permission: 'view_allocate_inspection',
              },
              {
                icon: 'bi-search',
                link: '/wms/fabric/inspection',
                label: 'Inspection',
                permission: 'view_inspection',
              },
              {
                icon: 'bi-box-arrow-up',
                link: '/wms/issue',
                label: 'Issue Fabric Request',
                permission: 'view_issue_fabric_request',
              },
              {
                icon: 'bi-check2-circle',
                link: '/wms/fabric/issued',
                label: 'Issue Fabric Action',
                permission: 'view_issued_fabric_action',
              },
              {
                icon: 'bi-kanban',
                link: '/wms/rack/track',
                label: 'Track Rack',
                permission: 'view_track_rack',
              },
              {
                icon: 'bi-binoculars',
                link: '/wms/track/fabric/roll',
                label: 'Track Fabric Roll',
                permission: 'view_track_fabric_roll',
              },
              {
                icon: 'bi-tools',
                link: '/wms/warehouse',
                label: 'Warehouse',
                permission: 'wms-admin',
              },
              {
                icon: 'bi-sliders',
                link: '/wms/customize/rack',
                label: 'Customize Rack',
                permission: 'customize_rack',
              },
              {
                icon: 'bi-arrow-repeat',
                link: '/wms/oc/reallocation',
                label: 'OC Reallocation Requests',
                permission: 'wms-admin',
              },
              {
                icon: 'bi-arrow-repeat',
                link: '/wms/oc/reallocation/trigger',
                label: 'OC Reallocation Trigger',
                permission: 'wms-admin',
              },
              {
                icon: 'bi-arrow-left-right',
                link: '/wms/change/pallet',
                label: 'Change Pallet',
                permission: 'view_change_pallet',
              },
            ];
            landingRoute = '/wms/welcome';
            break;
          case 'Troubleshoot':
            navbarItems = [
              {
                icon: 'bi-flag', // Represents a challenge or issue
                link: '/fpt/report/challenge',
                label: 'Challenge',
                permission: 'fpt',
              },
              {
                icon: 'bi-tools', // Represents fixing or resolving (for CAPA)
                link: '/fpt/resolve/challenge',
                label: 'CAPA',
                permission: 'fpt',
              },
              {
                icon: 'bi-file-earmark-bar-graph', // Represents reports or analytics
                link: '/fpt/challenges/report/list',
                label: 'Report',
                permission: 'fpt',
              },
              {
                icon: 'bi-tools',
                link: '/fpt/npt/line-allocator',
                label: 'Line Allocator',
                permission: 'npt',
              },
              {
                icon: 'bi-list-ul', // Represents a list
                link: '/fpt/npt/list',
                label: 'List NPT',
                permission: 'npt',
              },
              {
                icon: 'bi-plus-circle', // Represents adding
                link: '/fpt/npt/add',
                label: 'Add NPT',
                permission: 'npt',
              },
              {
                icon: 'bi-bar-chart-line', // Represents ticket status dashboard
                link: '/fpt/npt/ticket-status',
                label: 'Ticket Status',
                permission: 'npt',
              },
              {
                icon: 'bi-check-circle', // Represents resolution dashboard
                link: '/fpt/npt/resolution',
                label: 'Resolution',
                permission: 'npt',
              },
            ];
            landingRoute = '/fpt/welcome';
            break;
          case 'NPT':
            navbarItems = [
              {
                icon: 'bi-house',
                link: '/fpt/welcome',
                label: 'Welcome',
                permission: 'NPT-APP',
              },
              // {
              //   icon: 'bi-tools',
              //   link: '/fpt/npt/user/add',
              //   label: 'Add User',
              //   permission: 'NPT-LINE-ALLOCATION-PAGE',
              // },
              {
                icon: 'bi-tools',
                link: '/fpt/npt/user/list',
                label: 'List Users',
                permission: 'NPT-LINE-USERS',
              },
              {
                icon: 'bi-tools',
                link: '/fpt/npt/line-allocator-batch',
                label: 'Line Allocator Batch',
                permission: 'NPT-LINE-ALLOCATION-BATCH',
              },
              {
                icon: 'bi-tools',
                link: '/fpt/npt/line-allocator',
                label: 'Line Allocator',
                permission: 'NPT-LINE-ALLOCATION-PAGE',
              },
              {
                icon: 'bi-list-ul', // Represents a list
                link: '/fpt/npt/list',
                label: 'List NPT',
                permission: 'NPT-LIST-PAGE',
              },
              {
                icon: 'bi-plus-circle', // Represents adding
                link: '/fpt/npt/add',
                label: 'Add NPT',
                permission: 'NPT-ADD-PAGE',
              },
              {
                icon: 'bi-bar-chart-line', // Represents ticket status dashboard
                link: '/fpt/npt/ticket-status',
                label: 'Ticket Status',
                permission: 'NPT-TICKET-STATUS-PAGE',
              },
              {
                icon: 'bi-check-circle', // Represents resolution dashboard
                link: '/fpt/npt/resolution',
                label: 'Resolution',
                permission: 'NPT-RESOLUTION-PAGE',
              },
            ];
            landingRoute = '/fpt/welcome';
            break;
          case 'TechTicket':
            navbarItems = [
              {
                icon: 'bi-tools',
                link: '/tt/resolve/issue',
                label: 'Tickets',
                permission: 'TT-CREATE',
              },
            ];
            landingRoute = '/tt/welcome';
            break;
          case 'cuttingQC':
            navbarItems = [
              {
                icon: 'bi-gear',
                link: '/cqc/welcome',
                label: 'Home',
                permission: 'CQC',
              },
              {
                icon: 'bi-bug', // Changed to 'bi-bug'
                link: '/cqc/marker',
                label: 'Marker',
                permission: 'CQC',
              },
              // {
              //   icon: 'bi-gear', // Changed to 'bi-gear'
              //   link: '/cqc/marker/capa',
              //   label: 'MarkerCAPA',
              //   permission: 'TT-CREATE',
              // },
              {
                icon: 'bi-file-earmark', // Changed to 'bi-file-earmark'
                link: '/cqc/marker/report',
                label: 'MarkerReport',
                permission: 'CQC',
              },
              {
                icon: 'bi-pencil', // Changed to 'bi-pencil'
                link: '/cqc/spreading',
                label: 'spreading',
                permission: 'CQC',
              },
              // {
              //   icon: 'bi-file-earmark', // Changed to 'bi-file-earmark'
              //   link: '/cqc/spreading/capa',
              //   label: 'spreadingCAPA',
              //   permission: 'TT-CREATE',
              // },
              {
                icon: 'bi-bar-chart', // Changed to 'bi-bar-chart'
                link: '/cqc/spreading/report',
                label: 'spreadingReport',
                permission: 'CQC',
              },
            ];

            landingRoute = '/cqc/welcome';
            break;
          case 'WorkVault':
            navbarItems = [
              {
                icon: 'bi-house',
                link: '/pms/welcome',
                label: 'Welcome',
                permission: 'PMS-APP',
              },
              {
                icon: 'bi-building',
                link: '/pms/departments',
                label: 'Departments',
                permission: 'PMS-Departments',
              },
              {
                icon: 'bi-people',
                link: '/pms/teams',
                label: 'Teams',
                permission: 'PMS-Teams',
              },
              {
                icon: 'bi-chat-dots',
                link: '/pms/topics',
                label: 'Topics',
                permission: 'pms-topic',
              },
              {
                icon: 'bi-list-task',
                link: '/pms/task/types',
                label: 'Task Types',
                permission: 'pms-types',
              },
              {
                icon: 'bi-card-checklist',
                link: '/pms/tasks',
                label: 'Tasks',
                permission: 'pms-tasks',
              },
              {
                icon: 'bi-people',
                link: '/pms/team/tasks',
                label: 'Team Tasks',
                permission: 'pms-team-tasks',
              },
              {
                icon: 'bi-building',
                link: '/pms/department/tasks',
                label: 'Department Tasks',
                permission: 'PMS-MANAGER',
              },

              // {
              //   icon: 'bi-person-badge',
              //   link: '/pms/user/roles',
              //   label: 'User Roles',
              //   permission: 'PMS-VIEW',
              // },
              // {
              //   icon: 'bi-person',
              //   link: '/pms/users',
              //   label: 'Users',
              //   permission: 'PMS-VIEW',
              // },
            ];

            landingRoute = '/pms/welcome';
            break;
          case 'Audit-PRO':
            navbarItems = [
              {
                icon: 'bi-house',
                link: '/audit-pro/welcome',
                label: 'Welcome',
                permission: 'Audit-PRO-APP',
              },
              // Common
              // {
              //   icon: 'bi-speedometer2',
              //   link: '/audit-pro/dashboard',
              //   label: 'Dashboard',
              //   permission: 'Audit-PRO-APP',
              // },

              // {
              //   icon: 'bi-graph-up',
              //   link: '/audit-pro/report',
              //   label: 'Report',
              //   permission: 'Audit-PRO-APP',
              // },

              // Admin
              {
                icon: 'bi-building',
                link: '/audit-pro/admin/facility',
                label: 'Facility',
                permission: 'Audit-PRO-APP',
              },
              // {
              //   icon: 'bi-diagram-3',
              //   link: '/audit-pro/admin/facility-department',
              //   label: 'Facility Department',
              //   permission: 'Audit-PRO-APP',
              // },
              // {
              //   icon: 'bi-geo-alt',
              //   link: '/audit-pro/admin/facilitywise-location',
              //   label: 'Facilitywise Location',
              //   permission: 'Audit-PRO-APP',
              // },
              // {
              //   icon: 'bi-geo',
              //   link: '/audit-pro/admin/facilitywise-sub-location',
              //   label: 'Facilitywise Sub Location',
              //   permission: 'Audit-PRO-APP',
              // },
              // {
              //   icon: 'bi-people',
              //   link: '/audit-pro/admin/facilitywise-user-mapping',
              //   label: 'Facilitywise User Mapping',
              //   permission: 'Audit-PRO-APP',
              // },
              // {
              //   icon: 'bi-clock',
              //   link: '/audit-pro/admin/facility-shift',
              //   label: 'Facility Shift',
              //   permission: 'Audit-PRO-APP',
              // },
              // {
              //   icon: 'bi-question-circle',
              //   link: '/audit-pro/admin/question',
              //   label: 'Question',
              //   permission: 'Audit-PRO-APP',
              // },
              // {
              //   icon: 'bi-collection',
              //   link: '/audit-pro/admin/question-group',
              //   label: 'Question Group',
              //   permission: 'Audit-PRO-APP',
              // },
              // {
              //   icon: 'bi-diagram-2',
              //   link: '/audit-pro/admin/question-group-mapping',
              //   label: 'Question Group Mapping',
              //   permission: 'Audit-PRO-APP',
              // },

              // Library

              {
                icon: 'bi-tags',
                link: '/audit-pro/library/category',
                label: 'Library Category',
                permission: 'Audit-PRO-APP',
              },
              // {
              //   icon: 'bi-layers',
              //   link: '/audit-pro/library/section',
              //   label: 'Library Section',
              //   permission: 'Audit-PRO-APP',
              // },

              // 6S Audit
              // {
              //   icon: 'bi-clipboard-check',
              //   link: '/audit-pro/6s/audit',
              //   label: '6S Audit',
              //   permission: 'Audit-PRO-APP',
              // },
              {
                icon: 'bi-calendar-check',
                link: '/audit-pro/6s/audit-schedule',
                label: '6S Audit Schedule',
                permission: 'Audit-PRO-APP',
              },

              // Red Tag Audit
              // {
              //   icon: 'bi-clipboard-data',
              //   link: '/audit-pro/red-tag/audit',
              //   label: 'Red Tag Audit',
              //   permission: 'Audit-PRO-APP',
              // },
              {
                icon: 'bi-calendar-event',
                link: '/audit-pro/red-tag/audit-schedule',
                label: 'Red Tag Audit Schedule',
                permission: 'Audit-PRO-APP',
              },
              {
                icon: 'bi-journal-bookmark',
                link: '/audit-pro/library/home',
                label: 'Library Home',
                permission: 'Audit-PRO-APP',
              },
            ];
            landingRoute = '/audit-pro/welcome';
            break;
          case 'Fit Track':
            navbarItems = [
              {
                icon: 'bi-house',
                link: '/fittrack/welcome',
                label: 'Welcome',
                permission: 'FITTRACK-APP',
              },
              {
                icon: 'bi-person-badge',
                link: '/fittrack/register',
                label: 'Register',
                permission: 'fittrack-Register',
              },
              {
                icon: 'bi-people-fill',
                link: '/fittrack/members',
                label: 'Members',
                permission: 'fittrack-Members',
              },
              {
                icon: 'bi-credit-card',
                link: '/fittrack/members-payments',
                label: 'Payments',
                permission: 'fittrack-member-Payments',
              },
            ];
            landingRoute = '/fittrack/welcome';
            break;
          default:
            break;
        }

        // Pass the items to SharedService
        this.sharedService.updateNavbarItems(navbarItems);
        this.router.navigate([landingRoute]);
      });
  }

  setCardState(key: string, state: 'normal' | 'hover') {
    this.cardStates[key] = state;
  }
  getCardState(key: string) {
    return this.cardStates[key] || 'normal';
  }
}
