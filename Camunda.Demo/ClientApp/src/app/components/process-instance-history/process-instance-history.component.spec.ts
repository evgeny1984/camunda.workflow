/// <reference path="../../../../../node_modules/@types/jasmine/index.d.ts" />
import { TestBed, async, ComponentFixture, ComponentFixtureAutoDetect } from '@angular/core/testing';
import { BrowserModule, By } from "@angular/platform-browser";
import { ProcessInstanceHistoryComponent } from './process-instance-history.component';

let component: ProcessInstanceHistoryComponent;
let fixture: ComponentFixture<ProcessInstanceHistoryComponent>;

describe('ProcessInstanceHistory component', () => {
    beforeEach(async(() => {
        TestBed.configureTestingModule({
            declarations: [ ProcessInstanceHistoryComponent ],
            imports: [ BrowserModule ],
            providers: [
                { provide: ComponentFixtureAutoDetect, useValue: true }
            ]
        });
        fixture = TestBed.createComponent(ProcessInstanceHistoryComponent);
        component = fixture.componentInstance;
    }));

    it('should do something', async(() => {
        expect(true).toEqual(true);
    }));
});