import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { guestGuard } from './core/auth/guest.guard';

export const routes: Routes = [
    {
        path: 'login',
        canActivate: [guestGuard],
        loadComponent: () =>
            import('./pages/login/login.page').then(m => m.LoginPage),
    },
    {
        path: 'register',
        loadComponent: () =>
            import('./pages/register/register.page').then(m => m.RegisterPage),
    },
    {
        path: '',
        canActivateChild: [authGuard],
        children: [
            { path: '', redirectTo: 'bugs', pathMatch: 'full' },

            {
                path: 'bugs',
                loadComponent: () =>
                    import('./pages/bug-list/bug-list.page').then(
                        m => m.BugListPage,
                    ),
            },

            {
                path: 'bugs/new',
                loadComponent: () =>
                    import('./pages/bug-create/bug-create.page').then(
                        m => m.BugCreatePage,
                    ),
            },

            {
                path: 'bugs/:id',
                loadComponent: () =>
                    import('./pages/bug-details/bug-details.page').then(
                        m => m.BugDetailsPage,
                    ),
            },

            {
                path: 'kanban',
                loadComponent: () =>
                    import('./pages/kanban/kanban.page').then(
                        m => m.KanbanPage,
                    ),
            },
        ],
    },
];
