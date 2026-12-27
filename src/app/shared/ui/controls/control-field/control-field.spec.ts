import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ControlField } from './control-field';

describe('ControlField', () => {
  let component: ControlField;
  let fixture: ComponentFixture<ControlField>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ControlField],
    }).compileComponents();

    fixture = TestBed.createComponent(ControlField);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
