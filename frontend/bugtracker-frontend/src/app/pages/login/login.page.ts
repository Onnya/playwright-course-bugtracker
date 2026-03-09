import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    ReactiveFormsModule,
    FormBuilder,
    Validators,
    FormGroup,
} from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { FormControl } from '@angular/forms';

import { AuthService } from '../../core/auth/auth.service';
import { PasswordFieldComponent } from '../../components/password-field/password-field.component';
import { FormFieldComponent } from '../../components/form-field/form-field.component';

@Component({
    standalone: true,
    selector: 'app-login-page',
    imports: [
        CommonModule,
        ReactiveFormsModule,
        RouterLink,
        PasswordFieldComponent,
        FormFieldComponent,
    ],
    templateUrl: './login.page.html',
})
export class LoginPage {
    error = signal(false);
    loading = signal(false);
    showPassword = signal(false);
    form: FormGroup;
    returnUrl = '/bugs';

    constructor(
        private fb: FormBuilder,
        private auth: AuthService,
        private router: Router,
        private route: ActivatedRoute,
    ) {
        this.form = this.fb.nonNullable.group({
            username: ['', Validators.required],
            password: ['', Validators.required],
        });
        this.form.valueChanges.subscribe(() => {
            this.error.set(false);
        });
        this.returnUrl =
            this.route.snapshot.queryParamMap.get('returnUrl') || '/bugs';
    }

    submit() {
        if (this.loading()) return;

        this.error.set(false);

        if (this.form.invalid) return;

        this.loading.set(true);
        this.form.disable();

        const { username, password } = this.form.value;

        this.auth.login(username!, password!).subscribe({
            next: () => {
                this.router.navigateByUrl(this.returnUrl);
            },
            error: () => {
                this.form.enable();
                this.error.set(true);
                this.loading.set(false);
            },
        });
    }

    get passwordControl(): FormControl {
        return this.form.get('password') as FormControl;
    }
}
