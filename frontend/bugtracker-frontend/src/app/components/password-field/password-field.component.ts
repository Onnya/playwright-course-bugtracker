import { Component, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';

@Component({
    selector: 'app-password-field',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './password-field.component.html',
    styleUrl: './password-field.component.css',
})
export class PasswordFieldComponent {
    @Input() label = 'Password';
    @Input({ required: true }) control!: FormControl;

    show = signal(false);

    toggle() {
        this.show.set(!this.show());
    }
}
