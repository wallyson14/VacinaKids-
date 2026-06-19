import { Component, inject, OnInit, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { take } from 'rxjs';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonContent,
  IonItem,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonButton,
  IonIcon,
  ToastController,
} from '@ionic/angular/standalone';
import { ChildService } from '../../core/services/child.service';
import { Child } from '../../core/models/child.model';
import { Sex } from '../../core/models/enums';
import { DateUtil } from '../../core/utils/date.util';

/** Cadastro e edição de uma criança (mesma tela para os dois fluxos). */
@Component({
  selector: 'app-child-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonContent,
    IonItem,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonTextarea,
    IonButton,
    IonIcon,
  ],
  templateUrl: './child-form.page.html',
  styleUrl: './child-form.page.scss',
})
export class ChildFormPage implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly childService = inject(ChildService);
  private readonly toastCtrl = inject(ToastController);

  readonly sexes = Sex;
  readonly maxDate = DateUtil.toIso(DateUtil.today());
  readonly editingId = signal<string | null>(null);
  readonly saving = signal(false);

  /** Swatches da paleta para diferenciar visualmente cada criança. */
  readonly colors = ['#ABC270', '#FEC868', '#FDA769', '#8FA85A', '#E0B05C'];

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    birthDate: ['', Validators.required],
    sex: [Sex.Female, Validators.required],
    guardianName: [''],
    avatarColor: ['#ABC270'],
    notes: [''],
  });

  get isEditing(): boolean {
    return this.editingId() !== null;
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;
    this.editingId.set(id);
    this.childService
      .getById(id)
      .pipe(take(1))
      .subscribe((child) => {
        if (child) {
          this.form.patchValue({
            name: child.name,
            birthDate: child.birthDate,
            sex: child.sex,
            guardianName: child.guardianName ?? '',
            avatarColor: child.avatarColor ?? '#ABC270',
            notes: child.notes ?? '',
          });
        }
      });
  }

  pickColor(color: string): void {
    this.form.patchValue({ avatarColor: color });
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    const value = this.form.getRawValue();
    const child = new Child({
      name: value.name.trim(),
      birthDate: value.birthDate.slice(0, 10),
      sex: value.sex,
      guardianName: value.guardianName?.trim() || undefined,
      avatarColor: value.avatarColor,
      notes: value.notes?.trim() || undefined,
    });

    try {
      if (this.isEditing) {
        await this.childService.update(this.editingId()!, child);
        await this.notify('Cadastro atualizado!');
        await this.router.navigate(['/criancas', this.editingId()]);
      } else {
        const id = await this.childService.add(child);
        await this.notify('Criança cadastrada! 💚');
        await this.router.navigate(['/criancas', id]);
      }
    } finally {
      this.saving.set(false);
    }
  }

  private async notify(message: string): Promise<void> {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      color: 'dark',
    });
    await toast.present();
  }
}
