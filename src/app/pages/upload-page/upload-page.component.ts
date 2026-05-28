import { Component } from '@angular/core';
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
import { AuthorService } from '../../services/author.service';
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
  submitError: string | null = null;
  submitSuccess = false;

  storyType: string = '';
  storyTypes = Object.keys(StoryType).map(key => ({
    value: key.toLowerCase(),
    label: StoryType[key as keyof typeof StoryType]
  }));

  typeOptions: string[] = [];
  typeLabels: Record<string, string> = {};

  constructor(
    private fb: FormBuilder,
    private dreamService: DreamService,
    private nightmareService: NightmareService,
    private taleService: TaleService,
    private route: ActivatedRoute,
    private authorService: AuthorService
  ) {
    this.uploadForm = this.fb.group({
      storyType: ['', Validators.required],
      dreamType: [''],
      nightmareType: [''],
      taleType: [''],
      storyName: ['', Validators.required],
      description: [''],
      characters: this.fb.array([]),
      price: [0, [Validators.required, Validators.min(0)]],
      penName: ['']
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params: ParamMap) => {
      const rawType = params.get('type')?.toLowerCase() ?? '';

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
      return;
    }

    this.selectedStoryType = this.storyTypes.find(t => t.value === selectedTypeKey.toLowerCase())?.label ?? 'Hikayeni seç...';

    switch (this.selectedStoryType) {
      case 'Dream':
        this.typeOptions = Object.values(DreamType);
        this.typeLabels = DreamTypeLabels;
        break;
      case 'Nightmare':
        this.typeOptions = Object.values(NightmareType);
        this.typeLabels = NightmareTypeLabels;
        break;
      case 'Tale':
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
    this.submitError = null;
    this.submitSuccess = false;

    if (this.uploadForm.invalid) return;

    if (this.characters.length < 2) {
      this.submitError = 'At least 2 characters are required.';
      return;
    }

    const formData = this.uploadForm.value;
    const penName: string = (formData.penName ?? '').trim();

    if (penName) {
      this.authorService.register({ penName }).subscribe({
        next: res => this.saveStory(formData, res.data?.uuid, penName),
        error: () => this.saveStory(formData, undefined, penName),
      });
    } else {
      this.saveStory(formData, undefined, undefined);
    }
  }

  private buildBaseStoryData(formData: any, authorUuid?: string, authorPenName?: string) {
    return {
      characters: formData.characters,
      description: formData.description,
      price: Number(formData.price),
      ...(authorUuid    ? { authorUuid }    : {}),
      ...(authorPenName ? { authorPenName } : {}),
    };
  }

  private saveStory(formData: any, authorUuid?: string, authorPenName?: string): void {
    const baseData = this.buildBaseStoryData(formData, authorUuid, authorPenName);

    switch (this.selectedStoryType) {
      case StoryType.DREAM:
        this.dreamService.save({ ...baseData, dreamName: formData.storyName, dreamType: formData.dreamType } as unknown as Dream)
          .subscribe({ next: () => this.onSaveSuccess(), error: () => this.onSaveError() });
        break;
      case StoryType.NIGHTMARE:
        this.nightmareService.save({ ...baseData, nightmareName: formData.storyName, nightmareType: formData.nightmareType } as unknown as Nightmare)
          .subscribe({ next: () => this.onSaveSuccess(), error: () => this.onSaveError() });
        break;
      case StoryType.TALE:
        this.taleService.save({ ...baseData, taleName: formData.storyName, taleType: formData.taleType } as unknown as Tale)
          .subscribe({ next: () => this.onSaveSuccess(), error: () => this.onSaveError() });
        break;
      default:
        this.submitError = 'Unknown story type selected.';
    }
  }

  private onSaveSuccess() {
    this.submitSuccess = true;
    this.uploadForm.reset();
    this.characters.clear();
  }

  private onSaveError() {
    this.submitError = 'Failed to save story. Please try again.';
  }
}
