import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { TasksComponent } from './components/tasks/tasks.component';
import { DepartmentsComponent } from './components/departments/departments.component';
import { TaskTypeComponent } from './components/task-type/task-type.component';
import { TeamsComponent } from './components/teams/teams.component';
import { TopicsComponent } from './components/topics/topics.component';
import { UserRolesComponent } from './components/user-roles/user-roles.component';
import { UsersComponent } from './components/users/users.component';
import { ViewTaskComponent } from './components/view-task/view-task.component';
import { TeamTasksComponent } from './components/team-tasks/team-tasks.component';
import { DepartmentTasksComponent } from './components/department-tasks/department-tasks.component';
import { AddTaskComponent } from './components/add-task/add-task.component';
import { TopicTasksComponent } from './components/topic-tasks/topic-tasks.component';
import { TeamTopicsComponent } from './components/team-topics/team-topics.component';
import { AiChatComponent } from '../shared/components/ai/ai-chat/ai-chat.component';

const routes: Routes = [
  {
    path: 'welcome',
    component: WelcomeComponent,
    data: { title: 'Welcome - PMS' },
  },
  {
    path: 'departments',
    component: DepartmentsComponent,
    data: { title: 'Departments' },
  },
  {
    path: 'task/types',
    component: TaskTypeComponent,
    data: { title: 'Task Type' },
  },
  {
    path: 'tasks',
    component: TasksComponent,
    data: { title: 'Tasks' },
  },
  {
    path: 'team/tasks',
    component: TeamTasksComponent,
    data: { title: 'Team-Tasks' },
  },
  {
    path: 'department/tasks',
    component: DepartmentTasksComponent,
    data: { title: 'Department-Tasks' },
  },
  {
    path: 'task/view/:id',
    component: ViewTaskComponent,
    data: { title: 'View - Task' },
  },
  {
    path: 'teams',
    component: TeamsComponent,
    data: { title: 'Teams' },
  },
  {
    path: 'topics',
    component: TopicsComponent,
    data: { title: 'Topics' },
  },
  {
    path: 'team/topics',
    component: TeamTopicsComponent,
    data: { title: 'Team Topics' },
  },
  {
    path: 'topic/tasks',
    component: TopicTasksComponent,
    data: { title: 'Topic Tasks' },
  },
  {
    path: 'user/roles',
    component: UserRolesComponent,
    data: { title: 'User Roles' },
  },
  {
    path: 'users',
    component: UsersComponent,
    data: { title: 'Users' },
  },

  {
    path: 'tasks/add',
    component: AddTaskComponent,
    data: { title: 'Add-Task' },
  },
  {
    path: 'ai',
    component: AiChatComponent,
    data: { title: 'CHAT' },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PmsRoutingModule {}
