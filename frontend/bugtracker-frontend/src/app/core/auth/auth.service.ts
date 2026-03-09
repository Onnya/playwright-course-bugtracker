import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private readonly tokenKey = 'auth_token';
    private logoutTimer?: number;

    isAuthenticated = signal(false);
    currentUser = signal<string | null>(null);

    constructor(
        private http: HttpClient,
        private router: Router,
    ) {
        this.restoreSession();
    }

    login(username: string, password: string) {
        return this.http
            .post<{ token: string }>('http://localhost:8080/auth/login', {
                username,
                password,
            })
            .pipe(tap(res => this.setSession(res.token)));
    }

    logout() {
        localStorage.removeItem(this.tokenKey);

        this.isAuthenticated.set(false);
        this.currentUser.set(null);

        if (this.logoutTimer) {
            clearTimeout(this.logoutTimer);
        }

        this.router.navigate(['/login']);
    }

    getToken(): string | null {
        return localStorage.getItem(this.tokenKey);
    }

    register(username: string, password: string) {
        return this.http.post('http://localhost:8080/auth/register', {
            username,
            password,
        });
    }

    private restoreSession() {
        const token = localStorage.getItem(this.tokenKey);

        if (!token) return;

        const payload = this.parsePayload(token);

        if (!payload) {
            this.logout();
            return;
        }

        this.setSession(token);
    }

    private setSession(token: string) {
        localStorage.setItem(this.tokenKey, token);

        const payload = this.parsePayload(token);

        const username = payload?.sub || payload?.username || null;

        this.currentUser.set(username);
        this.isAuthenticated.set(true);

        this.scheduleAutoLogout(payload);
    }

    private parsePayload(token: string): any | null {
        try {
            return JSON.parse(atob(token.split('.')[1]));
        } catch {
            return null;
        }
    }

    private scheduleAutoLogout(payload: any) {
        if (!payload?.exp) return;

        const expiresAt = payload.exp * 1000;
        const delay = expiresAt - Date.now();

        if (delay <= 0) {
            this.logout();
            return;
        }

        if (this.logoutTimer) {
            clearTimeout(this.logoutTimer);
        }

        this.logoutTimer = window.setTimeout(() => {
            this.logout();
        }, delay);
    }
}
