import { Routes } from '@angular/router';
import { HomeComponent } from '../component/home/home.component';
import { DirectiveComponent } from '../component/directive/directive.component';
import { LoginComponent } from '../component/login/login.component';
import { ClassComponent } from '../component/class/class.component';
import { ControlFlowComponent } from '../component/control-flow/control-flow.component';
import { PipesComponent } from '../component/pipes/pipes.component';
import { TempletFormComponent } from '../component/templet-form/templet-form.component';
import { ReactiveFormComponent } from '../component/reactive-form/reactive-form.component';
import { CrossfieldComponent } from '../component/crossfield/crossfield.component';
import { MaterialComponent } from '../component/material/material.component';

export const routes: Routes = [
    {
        path:'home',
        component:HomeComponent
    },
    {
        path:'directive',
        component:DirectiveComponent
    },
    {
        path:'login',
        component:LoginComponent
    },
    {
        path:'class',
        component:ClassComponent
    },
    {
        path:'control-flow',
        component:ControlFlowComponent
    },
    {
        path:'Pipes',
        component:PipesComponent
    },
    {
        path:'templet',
        component:TempletFormComponent
    },
    {
        path:'reactive',
        component:ReactiveFormComponent
    },
     {
        path:'crossfield',
        component:CrossfieldComponent
    },
      {
        path:'material',
        component:MaterialComponent
    }

];
