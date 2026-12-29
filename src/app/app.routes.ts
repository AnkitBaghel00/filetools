import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { PhotoResize } from './pages/photo-resize/photo-resize';

export const routes: Routes = [
    { path: '', title: 'Home', component: Home},
    { path: 'photo-resize', title: 'Photo Resize', component:PhotoResize},
    { path: '**', redirectTo: ''},
];
