import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhotoResize } from './photo-resize';

describe('PhotoResize', () => {
  let component: PhotoResize;
  let fixture: ComponentFixture<PhotoResize>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhotoResize],
    }).compileComponents();

    fixture = TestBed.createComponent(PhotoResize);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
