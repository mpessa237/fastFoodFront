import { Routes } from '@angular/router';
import { Register } from './components/register/register';
import { Contact } from './components/contact/contact';
import { Menu } from './components/menu/menu';
import { LoginComponent } from './components/login/login';
import { AuthGuard } from './services/auth-guard';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { MenuList } from './components/menu-list/menu-list';
import { MenuForm } from './components/menu-form/menu-form';

export const routes: Routes = [

  {path:'login',component:LoginComponent},
  {path:'register',component:Register},
  {
    path: 'admin/dashboard',
    component: AdminDashboard,
    canActivate: [AuthGuard],
    data: { role: 'ADMIN' } // Rôle requis pour accéder à cette route
  },
  {path: 'contact',component:Contact},
  {
    path: 'admin',
    canActivate: [AuthGuard],
    children: [
      {
        path: 'dashboard',
        component: AdminDashboard,
        data: { role: 'ADMIN' }
      },
      {
        path: 'menus',
        component: MenuList,
        data: { role: 'ADMIN' }
      },
      {
        path: 'menus/add',
        component:MenuForm,
        data : { role: 'ADMIN'}
      }
    ]
  },
  {path:'menus',component:Menu}
];
