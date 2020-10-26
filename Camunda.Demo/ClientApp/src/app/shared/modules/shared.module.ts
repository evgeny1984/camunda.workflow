import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DxButtonModule, DxPopupModule, DxRangeSelectorModule, DxLoadPanelModule } from 'devextreme-angular';
import { AlertModule } from 'ngx-bootstrap/alert';
import { MessageBoxComponent } from '@shared/components/messagebox/messagebox.component';
import { ProgressBarComponent } from '@shared/components/progressbar/progressbar.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        AlertModule.forRoot(),
        DxPopupModule,
        DxButtonModule,
        DxLoadPanelModule,
        DxRangeSelectorModule
    ],
    exports: [
        MessageBoxComponent,
        ProgressBarComponent
    ],
    declarations: [
        ProgressBarComponent,
        MessageBoxComponent
    ],
    providers: [
    ]
})
export class SharedModule {

}
