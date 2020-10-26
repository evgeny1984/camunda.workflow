import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { ServiceBase } from '@shared/services/base.service';
import { Observable } from 'rxjs/internal/Observable';
import { ProcessDeinition } from '@models/process-definition.model';
import { ProcessDefinitionMessage } from '../../models/pd-message.model';

@Injectable()
export class CamundaService extends ServiceBase {
  constructor(http: HttpClient, @Inject('BASE_URL') baseUrl: string) {
    super(http, baseUrl);
  }

  getAllProcessDefinitions(): Observable<Array<ProcessDeinition>> {
    return this.fetchData<Array<ProcessDeinition>>('api/companies');
  }

  getProcessDefinitionById(id: number): Observable<ProcessDeinition> {
    return this.fetchData<ProcessDeinition>(`api/companies/${id}`);
  }

  createProcessDefinition(processDefinition: ProcessDeinition) {
    return this.post('api/companies', processDefinition);
  }

  updateProcessDefinition(processDefinition: ProcessDeinition) {
    return this.put('api/companies', processDefinition);
  }

  deleteProcessDefinition(processDefinitionId: string) {
    return this.delete(`api/companies/${processDefinitionId}`);
  }

  sendIncomingMessage(message: ProcessDefinitionMessage) {
    return this.put(`api/companies/${message.messageName}`, message);
  }

}
