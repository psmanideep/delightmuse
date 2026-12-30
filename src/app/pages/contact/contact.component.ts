import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { whatsappUrl } from '../../shared/whatsapp.component';
import { config } from '../../config';
import { SocialLinksComponent } from '../../shared/social-links.component';
@Component({
    selector: 'app-contact',
    imports: [ReactiveFormsModule, SocialLinksComponent],
    templateUrl: './contact.component.html',
    styleUrls: ['./contact.component.css'],
})
export class ContactComponent {
    private readonly sanitizer = inject(DomSanitizer);
    readonly config = config;

    readonly whatsapp = whatsappUrl('Hi Delightmuse, I have a question.');
    readonly mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
        config.mapUrl
    );

    readonly directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(config.mapQuery)}`;
    // ─── Form
    readonly form = inject(FormBuilder).nonNullable.group({
        name: ['', Validators.required],
        email: ['', [Validators.email]],
        phone: ['', [Validators.required, Validators.pattern(/^\+?[\d\s-]{10,15}$/)]],
        message: ['', Validators.required],
    });
    readonly fields = [
        { key: 'name', label: 'Your name', type: 'text', auto: 'name', error: 'Please enter your name.' },
        { key: 'email', label: 'Email (optional)', type: 'email', auto: 'email', error: 'Please enter a valid email.' },
        { key: 'phone', label: 'Phone', type: 'tel', auto: 'tel', error: 'Please enter a valid phone number.' },
        { key: 'message', label: 'How can we help?', type: 'textarea', auto: 'off', error: 'Please write a message.' },
    ] as const;
    readonly sending = signal(false);
    readonly status = signal('');

    // ─── Actions
    async send(): Promise<void> {
        if (this.form.invalid) return this.form.markAllAsTouched();
        const v = this.form.getRawValue();

        if (!config.formEndpoint) {
            const body = `${v.message}\n\nName: ${v.name}\nEmail: ${v.email}\nPhone: ${v.phone}`;
            location.href = `mailto:${config.email}?subject=${encodeURIComponent('Website enquiry from ' + v.name)}&body=${encodeURIComponent(body)}`;
            this.status.set('Your email app should open. Press send there to reach us.');
            return;
        }

        this.sending.set(true);
        try {
            const res = await fetch(config.formEndpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify(v),
            });
            if (!res.ok) throw new Error(`Form service ${res.status}`);
            this.form.reset();
            this.status.set('Thank you! We’ll get back to you soon.');
        } catch {
            this.status.set(`Sorry, that didn’t send. Please email ${config.email}.`);
        } finally {
            this.sending.set(false);
        }
    }
}