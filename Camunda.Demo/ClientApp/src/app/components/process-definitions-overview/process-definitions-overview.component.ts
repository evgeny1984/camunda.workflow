import { Component, OnInit, ChangeDetectorRef, HostListener, ViewChild } from '@angular/core';
import { ProgressBarService } from '@shared/services/progressbar.service';
import { CamundaService } from '@shared/services/camunda.service';
import { ProcessDefinition } from '@models/process-definition.model';
import { DxDataGridComponent } from 'devextreme-angular/ui/data-grid';
import { Router, NavigationExtras } from '@angular/router';

@Component({
  selector: 'app-process-definitions-overview',
  templateUrl: './process-definitions-overview.component.html',
  styleUrls: ['./process-definitions-overview.component.scss']
})
export class ProcessDefinitionsOverviewComponent implements OnInit {
  public processDefinitions: Array<ProcessDefinition>;
  public selectedProcessDefinition: ProcessDefinition;
  public gridHeight: number = 560;
  @ViewChild('processDefinitionsGrid', { static: true }) dataGrid: DxDataGridComponent;

  constructor(
    private progressbarService: ProgressBarService,
    private camundaService: CamundaService,
    private cdr: ChangeDetectorRef,
    private router: Router) {
    this.processDefinitions = new Array<ProcessDefinition>();
  }

  ngOnInit(): void {
    this.loadProcessDefinitions();
  }

  ngAfterViewInit(): void {
    this.calculateGridHeight();
    this.cdr.detectChanges();
  }

  /**
 * Handle the resize event to set the grid height
 * @param $event The event args
 */
  @HostListener('window:resize', ['$event'])
  onResize(event?) {
    this.calculateGridHeight();
  }

  /**Calculate the data grid height dynamically based on the window height and element position */
  private calculateGridHeight(): void {
    this.gridHeight = window.innerHeight - this.dataGrid.instance.element().getBoundingClientRect().top - 5;
  }

  private loadProcessDefinitions() {
    this.progressbarService.show('Loading process definitions...');
    this.camundaService.getAllProcessDefinitions().subscribe(
      (result: ProcessDefinition[]) => {
        this.processDefinitions = result;
        this.progressbarService.hide();
      },
      err => {
        this.progressbarService.hide();
      }
    );
  }

  onToolbarPreparing(e) {
    let toolbarItems = e.toolbarOptions.items;

    // Add new items
    toolbarItems.push({
      widget: "dxButton",
      options: {
        icon: "refresh",
        onClick: this.refreshProcesses.bind(this),
        hint: 'Refresh'
      },
      location: "after"
    });

    toolbarItems.push({
      widget: "dxButton",
      options: {
        icon: "message",
        onClick: this.refreshProcesses.bind(this),
        hint: 'Send message'
      },
      location: "after"
    });

    toolbarItems.push({
      widget: "dxButton",
      options: {
        icon: "plus",
        onClick: this.createNewProcess.bind(this),
        hint: 'New process'
      },
      location: "after"
    });
    toolbarItems.push({
      widget: "dxButton",
      options: {
        icon: "trash",
        onClick: this.deleteSelectedProcess.bind(this),
        hint: 'Delete process'
      },
      location: "after"
    });
  }

  public createNewProcess() {
    // Navigate to the diagram page and create a new process diagram
      this.router.navigate(['/modeler']);
  }

  public deleteSelectedProcess() {
    if (this.selectedProcessDefinition) {
      this.camundaService.deleteProcessDefinition(this.selectedProcessDefinition.id).subscribe(
        (result) => {
          this.loadProcessDefinitions();
        });

    }
  }

  public refreshProcesses() {
    this.loadProcessDefinitions();
  }

  public sendMessage() {
  }

  onSelectProcess(event) {
    if (event) {
      this.selectedProcessDefinition = event.data;
    }
  }

  public openSelectedProcess(event) {
    if (event) {
      let selectedProcess: ProcessDefinition = event.data;
      if (selectedProcess) {
        let navigationExtras: NavigationExtras = {
          queryParams: {
            "selectedProcessId": selectedProcess.id
          }
        };
        this.router.navigate(['/modeler'], navigationExtras);
      }
   
    }
  }
}
