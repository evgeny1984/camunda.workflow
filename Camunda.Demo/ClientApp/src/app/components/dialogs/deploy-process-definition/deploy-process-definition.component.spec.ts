/// <reference path="../../../../../../node_modules/@types/jasmine/index.d.ts" />
import { TestBed, async, ComponentFixture, ComponentFixtureAutoDetect } from '@angular/core/testing';
import { BrowserModule, By } from "@angular/platform-browser";
import { DeployProcessDefinitionComponent } from './deploy-process-definition.component';

let component: DeployProcessDefinitionComponent;
let fixture: ComponentFixture<DeployProcessDefinitionComponent>;

describe('DeployProcessDefinition component', () => {
    beforeEach(async(() => {
        TestBed.configureTestingModule({
            declarations: [ DeployProcessDefinitionComponent ],
            imports: [ BrowserModule ],
            providers: [
                { provide: ComponentFixtureAutoDetect, useValue: true }
            ]
        });
        fixture = TestBed.createComponent(DeployProcessDefinitionComponent);
        component = fixture.componentInstance;
    }));

    it('should do something', async(() => {
        expect(true).toEqual(true);
    }));
});