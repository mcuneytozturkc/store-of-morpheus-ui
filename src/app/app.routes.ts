import { Routes } from '@angular/router';
import { UploadPageComponent } from './pages/upload-page/upload-page.component';
import { LibraryOfMorpheusComponent } from './pages/library-of-morpheus/library-of-morpheus.component';
import { SendPageComponent } from './pages/send-page/send-page.component';
import { HomeComponent } from './pages/home/home.component';
import { NotFoundPageComponent } from './pages/not-found-page/not-found-page.component';
import { HowItWorksComponent } from './pages/how-it-works/how-it-works.component';
import { CartComponent } from './components/cart/cart.component';
import { OrderConfirmationComponent } from './pages/order-confirmation/order-confirmation.component';
import { StoryDetailComponent } from './pages/story-detail/story-detail.component';
import { AuthorProfileComponent } from './pages/author-profile/author-profile.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { RegisterComponent } from './pages/auth/register/register.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'auth/login',    component: LoginComponent },
  { path: 'auth/register', component: RegisterComponent },
  { path: 'upload/:type', component: UploadPageComponent, canActivate: [authGuard] },
  { path: 'library/:type/:uuid', component: StoryDetailComponent },
  { path: 'library/:type', component: LibraryOfMorpheusComponent },
  { path: 'send', component: SendPageComponent, canActivate: [authGuard] },
  { path: 'home', component: HomeComponent },
  { path: 'not-found', component: NotFoundPageComponent },
  { path: 'cart', component: CartComponent },
  { path: 'how', component: HowItWorksComponent },
  { path: 'order-confirmation', component: OrderConfirmationComponent, canActivate: [authGuard] },
  { path: 'author/:uuid', component: AuthorProfileComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/not-found' },
];
