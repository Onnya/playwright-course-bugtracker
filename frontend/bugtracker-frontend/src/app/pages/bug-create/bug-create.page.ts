import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BugService } from '../../services/bug.service';

import { FormFieldComponent } from '../../components/form-field/form-field.component';

@Component({
    standalone: true,
    selector: 'app-bug-create-page',
    imports: [
        CommonModule,
        ReactiveFormsModule,
        RouterLink,
        FormFieldComponent,
    ],
    styleUrl: './bug-create.page.css',
    templateUrl: './bug-create.page.html',
})
export class BugCreatePage {
    form;

    constructor(
        private fb: FormBuilder,
        private bugService: BugService,
        private router: Router,
    ) {
        this.form = this.fb.group({
            title: ['', Validators.required],
            description: [''],
            severity: ['', Validators.required],
            blocking: [false],
        });
    }

    submit(): void {
        if (this.form.invalid) {
            return;
        }

        this.bugService.createBug(this.form.value as any).subscribe(() => {
            this.router.navigate(['/bugs']);
        });
    }
}
