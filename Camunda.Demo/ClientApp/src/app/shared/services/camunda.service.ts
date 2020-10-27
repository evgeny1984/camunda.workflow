import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { ServiceBase } from '@shared/services/base.service';
import { Observable } from 'rxjs/internal/Observable';
import { ProcessDefinition } from '@models/process-definition.model';
import { ProcessDefinitionMessage } from '@models/pd-message.model';
import { ProcessDefinitionBpmn } from '@models/pd-bpmn';
import { ProcessDefinitionDeployment } from '@models/pd-deployment';

@Injectable()
export class CamundaService extends ServiceBase {
  constructor(http: HttpClient, @Inject('BASE_URL') baseUrl: string) {
    super(http, baseUrl);
  }

  getAllProcessDefinitions(): Observable<Array<ProcessDefinition>> {
    return this.fetchData<Array<ProcessDefinition>>('api/camundaengine');
  }

  getProcessDefinitionById(id: string): Observable<ProcessDefinition> {
    return this.fetchData<ProcessDefinition>(`api/camundaengine/${id}`);
  }

  getProcessDefinitionDiagram(id: string): Observable<ProcessDefinitionBpmn> {
    return this.fetchData<ProcessDefinitionBpmn>(`api/camundaengine/${id}/xml`);
  }

  createProcessDefinition(deployment: ProcessDefinitionDeployment) {
    return this.post('api/camundaengine', deployment);
  }

  updateProcessDefinition(processDefinition: ProcessDefinition) {
    return this.put('api/camundaengine', processDefinition);
  }

  deleteProcessDefinition(processDefinitionId: string) {
    return this.delete(`api/camundaengine/${processDefinitionId}`);
  }

  sendIncomingMessage(message: ProcessDefinitionMessage) {
    return this.put(`api/camundaengine/${message.messageName}`, message);
  }

}
