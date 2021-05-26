import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { RouterModule, PreloadAllModules, Routes } from '@angular/router';
import { AppComponent } from './components/app/app.component';
import { NavMenuComponent } from './components/nav-menu/nav-menu.component';
import { CamundaModellerComponent } from './components/camunda-modeller/camunda-modeller.component';
import { ProcessDefinitionsOverviewComponent } from './components/process-definitions-overview/process-definitions-overview.component';
import { SendCamundaMessageComponent } from './components/dialogs/send-camunda-message/send-camunda-message.component';
import { ProgressBarService } from './shared/services/progressbar.service';
import { SharedModule } from './shared/modules/shared.module';
import { DeployProcessDefinitionComponent } from './components/dialogs/deploy-process-definition/deploy-process-definition.component';
import { ProcessInstanceStatePipe } from './pipes/process-instance-state.pipe';
import { ProcessInstanceHistoryComponent } from './components/process-instance-history/process-instance-history.component';

const routes: Routes = [
  { path: '', component: ProcessDefinitionsOverviewComponent, pathMatch: 'full' },
  { path: 'modeler', component: CamundaModellerComponent, pathMatch: 'full' },
  { path: 'history', component: ProcessInstanceHistoryComponent, pathMatch: 'full' },
];

@NgModule({
  declarations: [
    AppComponent,
    NavMenuComponent,
    CamundaModellerComponent,
    ProcessDefinitionsOverviewComponent,
    SendCamundaMessageComponent,
    DeployProcessDefinitionComponent,
    ProcessInstanceHistoryComponent,
    ProcessInstanceStatePipe
  ],
  imports: [
    BrowserModule.withServerTransition({ appId: 'ng-cli-universal' }),
    HttpClientModule,
    FormsModule,
    SharedModule,
    RouterModule.forRoot(routes,
    {
    enableTracing: true,
    preloadingStrategy: PreloadAllModules,
    relativeLinkResolution: 'legacy'
})
  ],
  providers: [
    ProgressBarService,
    ProcessInstanceStatePipe
  ],
  bootstrap: [AppComponent],
  exports: [RouterModule]
})
export class AppModule { }
