/// <reference path="../../../../node_modules/@types/jasmine/index.d.ts" />
import { TestBed, async, ComponentFixture, ComponentFixtureAutoDetect } from '@angular/core/testing';
import { BrowserModule, By } from "@angular/platform-browser";
import { CamundaModellerComponent } from './camunda-modeller.component';

let component: CamundaModellerComponent;
let fixture: ComponentFixture<CamundaModellerComponent>;

describe('CamundaModeller component', () => {
    beforeEach(async(() => {
        TestBed.configureTestingModule({
            declarations: [ CamundaModellerComponent ],
            imports: [ BrowserModule ],
            providers: [
                { provide: ComponentFixtureAutoDetect, useValue: true }
            ]
        });
        fixture = TestBed.createComponent(CamundaModellerComponent);
        component = fixture.componentInstance;
    }));

    it('should do something', async(() => {
        expect(true).toEqual(true);
    }));
});
