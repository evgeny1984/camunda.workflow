import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MessageBoxComponent } from '@shared/components/messagebox/messagebox.component';
import { ProgressBarComponent } from '@shared/components/progressbar/progressbar.component';
import { AlertModule } from 'ngx-bootstrap/alert';
import { DevExtremeModule } from './devextreme.module';
import { CamundaService } from '../services/camunda.service';
import { ProcessInstanceStatePipe } from '../../pipes/process-instance-state.pipe';

@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    AlertModule.forRoot(),
    DevExtremeModule
  ],
  exports: [
    MessageBoxComponent,
    ProgressBarComponent,
    DevExtremeModule
  ],
  declarations: [
    ProgressBarComponent,
    MessageBoxComponent
  ],
  providers: [
    CamundaService
  ]
})
export class SharedModule {

}
