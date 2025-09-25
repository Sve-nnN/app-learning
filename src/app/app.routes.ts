import { Routes } from '@angular/router';

const baseTitle='App Learning';
const home = () => import('./shared/presentation/views/home/home').then(m => m.Home);
const about = () => import('./shared/presentation/views/about/about').then(m => m.About);
export const routes: Routes = [
    {path:'', loadComponent: home, title: baseTitle+' - Home' },
    {path:'about', loadComponent: about, title: baseTitle+' - About' },
    {path:'**', loadComponent: () => import('./shared/presentation/views/not-found/not-found').then(m => m.NotFound), title: baseTitle+' - Not Found' }
]
