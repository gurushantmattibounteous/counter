import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CounterComponent } from './counter.component';

describe('CounterComponent', () => {
  let component: CounterComponent;
  let fixture: ComponentFixture<CounterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CounterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should increment counter', () => {

    component.increment();

    expect(component.count).toBe(1);

  });

  it('should decrement counter', () => {

    component.count = 5;
    component.decrement();

    expect(component.count).toBe(4);

  });

  it('should reset counter', () => {

    component.count = 10;
    component.reset();

    expect(component.count).toBe(0);

  });

});









