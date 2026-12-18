import { Routes } from '@angular/router';
import { LibraryComponent } from './library.component';
import { MovieFormComponent } from './movie-form.component';
import { ProfileComponent } from './profile.component';
export const PRIVATE_ROUTES: Routes = [
 { path:'', redirectTo:'library', pathMatch:'full' },
 { path:'library', component:LibraryComponent },
 { path:'add', component:MovieFormComponent },
 { path:'edit/:id', component:MovieFormComponent },
 { path:'profile', component:ProfileComponent }
];
