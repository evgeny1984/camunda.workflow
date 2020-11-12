import { HttpClient } from '@angular/common/http';
import { AfterContentInit, Component, ElementRef, EventEmitter, OnDestroy, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CamundaPropertiesProvider, ElementTemplates, InjectionNames, MinimapModule, Modeler, OriginalPaletteProvider, OriginalPropertiesProvider, PropertiesPanelModule } from "@bol/bpmn-js/bpmn-js";
import * as BpmnJS from 'bpmn-js/dist/bpmn-modeler.production.min.js';
import CamundaModdleExtension from 'camunda-bpmn-moddle/lib';
import * as CamundaModdleDescriptor from "camunda-bpmn-moddle/resources/camunda.json";
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { importDiagram } from './rx';
import { CamundaService } from '@shared/services/camunda.service';
import { ProgressBarService } from '@shared/services/progressbar.service';
import { async } from 'rxjs/internal/scheduler/async';
import { Location } from '@angular/common';
import { ProcessDefinitionDeployment } from '../../models/pd-deployment';
import { CustomPropsProvider } from '../../bol/props-provider/CustomPropsProvider';
import { CustomPaletteProvider } from '../../bol/props-provider/CustomPaletteProvider';
import notify from 'devextreme/ui/notify';

@Component({
  selector: 'app-camunda-modeller',
  templateUrl: './camunda-modeller.component.html',
  styleUrls: ['./camunda-modeller.component.scss']
})

export class CamundaModellerComponent implements AfterContentInit, OnDestroy, OnInit {
  title = 'Angular/BPMN';
  // instantiate BpmnJS with component
  private modeler: BpmnJS;
  private selectedProcessId: string;
  private diagramXml: string;
  private selectedProcessDiagram: string;
  public deployButtonText: string = "DEPLOY";

  // retrieve DOM element reference
  @ViewChild('ref', { static: true }) private el: ElementRef;
  @ViewChild('properties', { static: true }) private properties: ElementRef;
  @Output() private importDone: EventEmitter<any> = new EventEmitter();

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private progressbarService: ProgressBarService,
    private camundaService: CamundaService,
    private location: Location) {

    this.modeler = new Modeler({
      keyboard: {
        bindTo: document
      },
      additionalModules: [
        PropertiesPanelModule,
        { [InjectionNames.elementTemplates]: ['type', ElementTemplates.elementTemplates[1]] },
        // Re-use original bpmn-properties-module, see CustomPropsProvider
        { [InjectionNames.propertiesProvider]: ['type', CamundaPropertiesProvider.propertiesProvider[1]] },
        // Re-use original palette, see CustomPaletteProvider
        { [InjectionNames.originalPaletteProvider]: ['type', OriginalPaletteProvider] }
      ],
      // make camunda prefix known for import, editing and export
      moddleExtensions: {
        camunda: CamundaModdleDescriptor
      }

    });

    this.route.queryParams.subscribe(params => {
      this.selectedProcessId = params["selectedProcessId"];
      this.selectedProcessDiagram = params["selectedProcessDiagram"];
    });

    this.modeler.on('import.done', ({ error }) => {
      if (!error) {
        this.modeler.get('canvas').zoom('fit-viewport');
      }
    });
  }

  async ngOnInit(): Promise<void> {
    // Load selected bpmn
    if (this.selectedProcessId) {
      // Send the id to the component get the diagram
      this.camundaService.getProcessDefinitionDiagram(this.selectedProcessId).subscribe(
        async (result) => {
          if (result) {
            await this.loadDiagram(result.bpmn20Xml, false);
            console.log(result);
          }
        },
        err => {
          this.progressbarService.hide();
        }
      );
    } else if (this.selectedProcessDiagram) {
      await this.loadDiagram(this.selectedProcessDiagram, true);
    }
    else {
      this.deployButtonText = "DEPLOY";
      // Create new diagram
      this.createNewDiagram();
    }
  }

  private async loadDiagram(diagramXml: string, openedFile: boolean) {
    this.diagramXml = diagramXml;
    await this.modeler.importXML(this.diagramXml);
    if (openedFile)
      this.deployButtonText = "DEPLOY";
    else
      this.deployButtonText = "UPDATE";
  }

  ngAfterContentInit(): void {
    // attach BpmnJS instance to DOM element
    this.modeler.attachTo(this.el.nativeElement);

    // attach it to some other element
    var propertiesPanel = this.modeler.get('propertiesPanel');
    propertiesPanel.attachTo(this.properties.nativeElement);
  }

  ngOnDestroy(): void {
    // destroy BpmnJS instance
    this.modeler.destroy();
  }

  onBackClicked() {
    this.location.back();
  }

  onInitiateClicked() {

  }

  async onDeployedClicked() {
    let processDeployment: ProcessDefinitionDeployment = new ProcessDefinitionDeployment();
    processDeployment.duplicateFiltering = true;

    // Save diagram
    const result = await this.modeler.saveXML();
    let registry = this.modeler.get('elementRegistry');
    let allElements = registry.getAll();
    let root = allElements[0].id;

    processDeployment.name = root;
    processDeployment.bpmn20Xml = result.xml;
    await this.camundaService.createProcessDefinition(processDeployment).subscribe(
      async (result) => {
        notify("Process definition was successfuly deployed", "success", 600);
        console.log(result);
      });
  }

  /**
   * Load diagram from URL and emit completion event
   */
  loadUrl(url: string) {

    return (
      this.http.get(url, { responseType: 'text' }).pipe(
        catchError(err => throwError(err))
      ).subscribe(
        async (xml) => {
          await this.modeler.importXML(xml);
        }
      )
    );
  }

  handleError(err: any) {
    if (err) {
      console.warn('Ups, error: ', err);
    }
  }

  async saveBpmn() {
    try {
      const result = await this.modeler.saveXML();

      let registry = this.modeler.get('elementRegistry');

      const xml = result.xml;
      console.log(xml);
      return xml;
    } catch (err) {
      console.log(err);
      return "";
    }
  }

  async createNewDiagram() {
    try {
      const result = await this.modeler.createDiagram();
      const { warnings } = result;
      console.log(warnings);
    } catch (err) {
      console.log(err.message, err.warnings);
    }
  }

  openMiniMap() {
    this.modeler.get('minimap').open();
  }
}
