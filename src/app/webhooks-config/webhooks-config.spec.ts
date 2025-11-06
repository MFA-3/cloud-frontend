import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WebhooksConfig } from './webhooks-config';

describe('WebhooksConfig', () => {
  let component: WebhooksConfig;
  let fixture: ComponentFixture<WebhooksConfig>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WebhooksConfig]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WebhooksConfig);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
