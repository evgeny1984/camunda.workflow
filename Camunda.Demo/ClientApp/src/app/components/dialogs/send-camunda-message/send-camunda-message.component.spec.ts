/// <reference path="../../../../../node_modules/@types/jasmine/index.d.ts" />
import { TestBed, async, ComponentFixture, ComponentFixtureAutoDetect } from '@angular/core/testing';
import { BrowserModule, By } from "@angular/platform-browser";
import { SendCamundaMessageComponent } from './send-camunda-message.component';

let component: SendCamundaMessageComponent;
let fixture: ComponentFixture<SendCamundaMessageComponent>;

describe('SendCamundaMessage component', () => {
    beforeEach(async(() => {
        TestBed.configureTestingModule({
            declarations: [ SendCamundaMessageComponent ],
            imports: [ BrowserModule ],
            providers: [
                { provide: ComponentFixtureAutoDetect, useValue: true }
            ]
        });
        fixture = TestBed.createComponent(SendCamundaMessageComponent);
        component = fixture.componentInstance;
    }));

    it('should do something', async(() => {
        expect(true).toEqual(true);
    }));
});
