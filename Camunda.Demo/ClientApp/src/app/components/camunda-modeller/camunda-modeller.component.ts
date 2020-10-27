import { HttpClient } from '@angular/common/http';
import { AfterContentInit, Component, ElementRef, EventEmitter, OnDestroy, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CamundaProvider, MinimapModule, Modeler, PropertiesPanelModule } from "@bol/bpmn-js/bpmn-js";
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
        MinimapModule,
        PropertiesPanelModule,
        CamundaProvider,
        CamundaModdleExtension,
      ],
      // make camunda prefix known for import, editing and export
      moddleExtensions: {
        camunda: CamundaModdleDescriptor
      }

    });

    this.route.queryParams.subscribe(params => {
      this.selectedProcessId = params["selectedProcessId"];
    });

    this.modeler.on('import.done', ({ error }) => {
      if (!error) {
        this.modeler.get('canvas').zoom('fit-viewport');
      }
    });
  }

  ngOnInit(): void {
    // Load selected bpmn
    if (this.selectedProcessId) {
      // Send the id to the component get the diagram
      this.camundaService.getProcessDefinitionDiagram(this.selectedProcessId).subscribe(
        async (result) => {
          if ( result) {
            this.diagramXml = result.bpmn20Xml;
            await this.modeler.importXML(this.diagramXml);
            this.deployButtonText = "UPDATE";
            console.log(result);
          }
        },
        err => {
          this.progressbarService.hide();
        }
      );
    }
    else {
      this.deployButtonText = "DEPLOY";
      // Create new diagram
      this.createNewDiagram();
    }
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
