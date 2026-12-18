import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { CatalogComponent } from './catalog.component';
import { MovieDetailsComponent } from './movie-details.component';

export const PUBLIC_ROUTES: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'catalog', component: CatalogComponent },
  { path: 'movie/:id', component: MovieDetailsComponent }
];
