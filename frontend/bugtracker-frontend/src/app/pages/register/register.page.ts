import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    ReactiveFormsModule,
    FormBuilder,
    Validators,
    FormControl,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../core/auth/auth.service';
import { PasswordFieldComponent } from '../../components/password-field/password-field.component';
import { FormFieldComponent } from '../../components/form-field/form-field.component';

@Component({
    standalone: true,
    selector: 'app-register-page',
    imports: [
        CommonModule,
        ReactiveFormsModule,
        RouterLink,
        PasswordFieldComponent,
        FormFieldComponent,
    ],
    templateUrl: './register.page.html',
})
export class RegisterPage {
    error = signal<string | null>(null);
    loading = signal(false);
    showPassword = signal(false);
    showConfirmPassword = signal(false);

    form;

    constructor(
        private fb: FormBuilder,
        private auth: AuthService,
        private router: Router,
    ) {
        this.form = this.fb.group({
            username: ['', [Validators.required, Validators.minLength(3)]],
            password: ['', [Validators.required, Validators.minLength(6)]],
            confirm: ['', Validators.required],
        });
    }

    submit() {
        if (this.form.invalid || this.loading()) return;

        const { username, password, confirm } = this.form.value;

        if (password !== confirm) {
            this.error.set('Passwords do not match');
            return;
        }

        this.loading.set(true);
        this.error.set(null);

        this.auth.register(username!, password!).subscribe({
            next: () => {
                this.auth.login(username!, password!).subscribe({
                    next: () => {
                        this.router.navigate(['/bugs']);
                    },
                    error: () => {
                        this.error.set('Login failed after registration');
                        this.loading.set(false);
                    },
                });
            },
            error: err => {
                if (err.status === 409) {
                    this.error.set('Username already exists');
                } else {
                    this.error.set('Registration failed');
                }
                this.loading.set(false);
            },
        });
    }
    passwordMismatch() {
        const { password, confirm } = this.form.value;
        return password && confirm && password !== confirm;
    }

    get passwordControl(): FormControl {
        return this.form.get('password') as FormControl;
    }

    get confirmControl(): FormControl {
        return this.form.get('confirm') as FormControl;
    }
}
