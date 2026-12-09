import { RouterModule, Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { Cv } from './cv/cv';
import { HomeAccounts } from './accounts/home-accounts/home-accounts';
import { HomeProducts } from './products/home-products/home-products';

export const myroutes: Routes = [
    //Version 3 avec children
    { path: '', loadComponent: () => import('./accueil/accueil').then((c) => c.Accueil) },
    {
        path: 'cv', children: [
            { path: '', loadComponent: () => import('./cv/cv').then((c) => c.Cv) },
            {
                path: 'add',
                loadComponent: () => import('./add/add').then((c) => c.Add),
            },
            {
                path: ':candidatId',
                children: [
                    {
                        path: '',
                        loadComponent: () => import('./infos/infos').then((c) => c.Infos),
                    },
                    {
                        path: 'edit',
                        loadComponent: () => import('./editer/editer').then((c) => c.Editer),
                    },

                ]
            },

        ]
    },
    {
        path: 'accounts',
        loadComponent: () =>
            import('./accounts/home-accounts/home-accounts').then((c) => c.HomeAccounts),
    },
    {
        path: 'products',
        loadComponent: () =>
            import('./products/home-products/home-products').then((c) => c.HomeProducts),
    },
    {
        path: 'manage-servers',
        loadComponent: () => import('./manage-servers/manage-servers').then((c) => c.ManageServers),
    },
    {
        path: 'servers',
        loadChildren: () => import("./sub/sub-module").then(m => m.SubModule)
    },
    {
        path: 'login',
        loadComponent: () => import("./login/login").then(m => m.Login)
    },
    {
        path: 'not-found',
        loadComponent: () => import('./not-found/not-found').then((c) => c.NotFound),
    },
    {
        path: '**',
        redirectTo: 'not-found',
    },
    //Version 2 avec children
    // { path: '', loadComponent: () => import('./accueil/accueil').then((c) => c.Accueil) },
    // {
    //     path: 'cv',loadComponent: () => import('./cv/cv').then((c) => c.Cv), children: [
    //         {
    //             path: 'add',
    //             loadComponent: () => import('./add/add').then((c) => c.Add),
    //         },
    //         {
    //             path: ':candidatId',
    //             children: [
    //                 {
    //                     path: '',
    //                     loadComponent: () => import('./infos/infos').then((c) => c.Infos),
    //                 },
    //                 {
    //                     path: 'edit',
    //                     loadComponent: () => import('./editer/editer').then((c) => c.Editer),
    //                 },

    //             ]
    //         },

    //     ]
    // },
    // {
    //     path: 'accounts',
    //     loadComponent: () =>
    //         import('./accounts/home-accounts/home-accounts').then((c) => c.HomeAccounts),
    // },
    // {
    //     path: 'products',
    //     loadComponent: () =>
    //         import('./products/home-products/home-products').then((c) => c.HomeProducts),
    // },
    // {
    //     path: 'servers',
    //     loadComponent: () => import('./manage-servers/manage-servers').then((c) => c.ManageServers),
    // },
    // {
    //     path: 'not-found',
    //     loadComponent: () => import('./not-found/not-found').then((c) => c.NotFound),
    // },
    // {
    //     path: '**',
    //     redirectTo: 'not-found',
    // },

    // Version 1
    // { path: '', loadComponent: () => import('./accueil/accueil').then((c) => c.Accueil) },

    // { path: 'cv', loadComponent: () => import('./cv/cv').then((c) => c.Cv) },
    // {
    //     path: 'cv/add',
    //     loadComponent: () => import('./add/add').then((c) => c.Add),
    // },
    // {
    //     path: 'cv/:candidatId',
    //     loadComponent: () => import('./infos/infos').then((c) => c.Infos),
    // },
    // {
    //     path: 'cv/:candidatId/edit',
    //     loadComponent: () => import('./editer/editer').then((c) => c.Editer),
    // },
    // {
    //     path: 'accounts',
    //     loadComponent: () =>
    //         import('./accounts/home-accounts/home-accounts').then((c) => c.HomeAccounts),
    // },
    // {
    //     path: 'products',
    //     loadComponent: () =>
    //         import('./products/home-products/home-products').then((c) => c.HomeProducts),
    // },
    // {
    //     path: 'servers',
    //     loadComponent: () => import('./manage-servers/manage-servers').then((c) => c.ManageServers),
    // },
    // {
    //     path: 'not-found',
    //     loadComponent: () => import('./not-found/not-found').then((c) => c.NotFound),
    // },
    // {
    //     path: '**',
    //     redirectTo: 'not-found',
    // },
];
