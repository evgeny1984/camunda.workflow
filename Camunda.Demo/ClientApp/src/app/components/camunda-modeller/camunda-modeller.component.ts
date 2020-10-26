import { Component, OnInit, ElementRef, Output, ViewChild, Input, EventEmitter, AfterContentInit, OnChanges, OnDestroy, SimpleChanges, } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Modeler, OriginalPropertiesProvider, InjectionNames, OriginalPaletteProvider, PropertiesPanelModule, CamundaProvider, MinimapModule } from "@bol/bpmn-js/bpmn-js";
import { CustomPropsProvider } from '@bol/props-provider/CustomPropsProvider';
import { CustomPaletteProvider } from "@bol/props-provider/CustomPaletteProvider";
import * as CamundaModdleDescriptor from "camunda-bpmn-moddle/resources/camunda.json";
import CamundaModdleExtension from 'camunda-bpmn-moddle/lib';
import { catchError } from 'rxjs/operators';
import { importDiagram } from './rx';
import { throwError } from 'rxjs';
import * as BpmnJS from 'bpmn-js/dist/bpmn-modeler.production.min.js';

@Component({
  selector: 'app-camunda-modeller',
  templateUrl: './camunda-modeller.component.html',
  styleUrls: ['./camunda-modeller.component.scss']
})

export class CamundaModellerComponent implements AfterContentInit, OnChanges, OnDestroy {
  title = 'Angular/BPMN';
  // instantiate BpmnJS with component
  private modeler: BpmnJS;
  
  // retrieve DOM element reference
  @ViewChild('ref', { static: true }) private el: ElementRef;
  @ViewChild('properties', { static: true }) private properties: ElementRef;
  @Output() private importDone: EventEmitter<any> = new EventEmitter();
  @Input() private url: string;

  constructor(private http: HttpClient) {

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

    this.modeler.on('import.done', ({ error }) => {
      if (!error) {
        this.modeler.get('canvas').zoom('fit-viewport');
      }
    });
  }

  ngAfterContentInit(): void {
    // attach BpmnJS instance to DOM element
    this.modeler.attachTo(this.el.nativeElement);

    // attach it to some other element
    var propertiesPanel = this.modeler.get('propertiesPanel');
    propertiesPanel.attachTo(this.properties.nativeElement);
  }

  ngOnChanges(changes: SimpleChanges) {
    // re-import whenever the url changes
    if (changes.url) {
      this.loadUrl(changes.url.currentValue);
    }
  }

  ngOnDestroy(): void {
    // destroy BpmnJS instance
    this.modeler.destroy();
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

  load(): void {
    const url = 'https://cdn.staticaly.com/gh/bpmn-io/bpmn-js-examples/dfceecba/starter/diagram.bpmn';
    this.http.get(url, { responseType: 'text' }).pipe(
      catchError(err => throwError(err)),
      importDiagram(this.modeler)
    ).subscribe(
      (warnings) => {
        this.importDone.emit({
          type: 'success',
          warnings
        });
      },
      (err) => {
        this.importDone.emit({
          type: 'error',
          error: err
        });
      }
    )
  }

  async save() {
    try {
      const result = await this.modeler.saveXML();
      const { xml } = result;
      console.log(xml);
    } catch (err) {
      console.log(err);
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
