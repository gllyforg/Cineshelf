import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
@Component({
 standalone:true,
 template:`<section class="form-page"><p class="eyebrow">ЛИЧНЫЙ КАБИНЕТ</p><h1>Профиль</h1><div class="profile-card"><div class="avatar">{{auth.user?.name?.slice(0,1)}}</div><div><h2>{{auth.user?.name}}</h2><p>{{auth.user?.email}}</p></div></div><p class="muted"></p></section>`
})
export class ProfileComponent { constructor(public auth:AuthService){} }
