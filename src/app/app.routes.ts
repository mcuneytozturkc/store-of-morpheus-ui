import { Routes } from '@angular/router';
import { UploadPageComponent } from './pages/upload-page/upload-page.component';
import { LibraryOfMorpheusComponent } from './pages/library-of-morpheus/library-of-morpheus.component';
import { SendPageComponent } from './pages/send-page/send-page.component';
import { HomeComponent } from './pages/home/home.component';
import { NotFoundPageComponent } from './pages/not-found-page/not-found-page.component';
import { HowItWorksComponent } from './pages/how-it-works/how-it-works.component';
import { CartComponent } from './components/cart/cart.component';

export const routes: Routes = [
  { path: 'upload/:type', component: UploadPageComponent },
  { path: 'library/:type', component: LibraryOfMorpheusComponent },
  { path: 'send', component: SendPageComponent },
  { path: 'home', component: HomeComponent },
  { path: 'not-found', component: NotFoundPageComponent },
  { path: 'cart', component: CartComponent },
  { path: 'how', component: HowItWorksComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/not-found' },
];
