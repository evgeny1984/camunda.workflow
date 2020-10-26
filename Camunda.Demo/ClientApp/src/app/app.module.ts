import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { AppComponent } from './components/app/app.component';
import { NavMenuComponent } from './components/nav-menu/nav-menu.component';
import { CamundaModellerComponent } from './components/camunda-modeller/camunda-modeller.component';
import { ProcessDefinitionsOverviewComponent } from './components/process-definitions-overview/process-definitions-overview.component';
import { SendCamundaMessageComponent } from './components/send-camunda-message/send-camunda-message.component';
import { ProgressBarService } from './shared/services/progressbar.service';


@NgModule({
  declarations: [
    AppComponent,
    NavMenuComponent,
    CamundaModellerComponent,
    ProcessDefinitionsOverviewComponent,
    SendCamundaMessageComponent
  ],
  imports: [
    BrowserModule.withServerTransition({ appId: 'ng-cli-universal' }),
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot([
      { path: '', component: CamundaModellerComponent, pathMatch: 'full' }
    ])
  ],
  providers: [ProgressBarService],
  bootstrap: [AppComponent]
})
export class AppModule { }
