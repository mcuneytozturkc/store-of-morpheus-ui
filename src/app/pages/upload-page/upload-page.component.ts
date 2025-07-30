import { Component, Type } from '@angular/core';
import { DreamType } from '../../model/dream-model/dream-type.enum';
import { NightmareType } from '../../model/nightmare-model/nightmare-type.enum';
import { TaleType } from '../../model/tale-model/tale-type.enum';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StoryPlaceholders, StoryType } from '../../model/base/story-type.model';
import { Tale } from '../../model/tale-model/tale.model';
import { Nightmare } from '../../model/nightmare-model/nightmare.model';
import { Dream } from '../../model/dream-model/dream.model';
import { DreamService } from '../../services/dream.service';
import { NightmareService } from '../../services/nightmare.service';
import { TaleService } from '../../services/tale.service';
import { ButtonComponent } from '../../components/button/button.component';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { DreamTypeLabels } from '../../model/dream-model/dream-type-labels.model';
import { NightmareTypeLabels } from '../../model/nightmare-model/nightmare-type-labels.model';
import { TaleTypeLabels } from '../../model/tale-model/tale-type-labels.model';

@Component({
  standalone: true,
  selector: 'app-upload-page',
  templateUrl: './upload-page.component.html',
  styleUrl: './upload-page.component.css',
  imports: [CommonModule, ButtonComponent, ReactiveFormsModule],
})
export class UploadPageComponent {
  uploadForm: FormGroup;
  storyTypeOptions = ['dreams', 'nightmares', 'tales'];
  selectedStoryType: string = 'Hikayeni seç...';
  storyNamePlaceholder: string = '';
  descriptionPlaceholder: string = '';


  storyType: string = '';
  storyTypes = Object.keys(StoryType).map(key => ({
    value: key.toLowerCase(),
    label: StoryType[key as keyof typeof StoryType]
  }));

  typeOptions: string[] = [];
  typeLabels: any;

  constructor(
    private fb: FormBuilder,
    private dreamService: DreamService,
    private nightmareService: NightmareService,
    private taleService: TaleService,
    private route: ActivatedRoute
  ) {
    this.uploadForm = this.fb.group({
      storyType: ['', Validators.required],
      dreamType: [''],
      nightmareType: [''],
      taleType: [''],
      storyName: ['', Validators.required],
      description: [''],
      characters: this.fb.array([]),
      price: ['']
    });
  }


  ngOnInit(): void {
    this.route.paramMap.subscribe((params: ParamMap) => {
      const rawType = params.get('type')?.toLowerCase() || '';

      if (this.storyTypeOptions.includes(rawType)) {
        const cleanedType = rawType.endsWith('s') ? rawType.slice(0, -1) : rawType;

        this.storyType = cleanedType;

        this.uploadForm.controls['storyType'].setValue(cleanedType);

        this.onStoryTypeChange();
      }
    });
  }


  get characters() {
    return this.uploadForm.controls['characters'] as FormArray;
  }

  addCharacter() {
    const characterForm = this.fb.group({
      characterName: ['', Validators.required],
      characterRole: ['', Validators.required],
    });
    this.characters.push(characterForm);
  }

  removeCharacter(index: number) {
    this.characters.removeAt(index);
  }

  onStoryTypeChange() {
    const selectedTypeKey = this.uploadForm.controls['storyType'].value.toUpperCase();
    const selectedType = StoryType[selectedTypeKey as keyof typeof StoryType];

    if (!StoryPlaceholders[selectedType]) {
      console.warn(`"${selectedType}" için placeholder bulunamadı.`);
      return;
    }

    this.selectedStoryType = this.storyTypes.find(type => type.value === selectedTypeKey.toLowerCase())?.label || 'Hikayeni seç...';

    switch (this.selectedStoryType) {
      case 'dream':
        this.typeOptions = Object.values(DreamType);
        this.typeLabels = DreamTypeLabels;
        break;
      case 'nightmare':
        this.typeOptions = Object.values(NightmareType);
        this.typeLabels = NightmareTypeLabels;
        break;
      case 'tale':
        this.typeOptions = Object.values(TaleType);
        this.typeLabels = TaleTypeLabels;
        break;
      default:
        this.typeOptions = [];
        break;
    }

    this.storyNamePlaceholder = StoryPlaceholders[selectedType].storyName;
    this.descriptionPlaceholder = StoryPlaceholders[selectedType].description;
  }




  onSubmit() {
    if (this.uploadForm.valid) {
      const formData = this.uploadForm.value;
      const numberOfInterestedPeople = this.characters.length;

      if (formData.characters.length < 2) {
        alert('En az iki karakter gerekli.');
        return;
      }

      let formattedData;

      switch (this.selectedStoryType) {
        case StoryType.DREAM:
          formattedData = {
            ...this.buildBaseStoryData(formData),
            dreamType: formData.dreamType
          } as Dream;
          this.dreamService.save(formattedData);
          break;

        case StoryType.NIGHTMARE:
          formattedData = {
            ...this.buildBaseStoryData(formData),
            nightmareType: formData.nightmareType
          } as Nightmare;
          this.nightmareService.save(formattedData);
          break;

        case StoryType.TALE:
          formattedData = {
            ...this.buildBaseStoryData(formData),
            taleType: formData.taleType
          } as Tale;
          this.taleService.save(formattedData);
          break;

        default:
          console.error('Bilinmeyen hikaye türü:', formData.storyType);
          return;
      }
    }
  }

  private buildBaseStoryData(formData: any): any {
    return {
      storyName: formData.storyName,
      numberOfInterestedPeople: this.characters.length,
      characters: formData.characters,
      description: formData.description,
      price: formData.price + ' $'
    };
  }


}
