import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { BugDetails } from '../models/bug.model';
import { BugStatus } from '../models/bug-status';
import { PageResponse } from '../models/page-response.model';

export interface CreateBugRequest {
    title: string;
    description: string;
    severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    blocking: boolean;
}

@Injectable({ providedIn: 'root' })
export class BugService {
    private readonly apiUrl = 'http://localhost:8080/api/bugs';

    constructor(private http: HttpClient) {}

    getBugs(page: number, size: number): Observable<PageResponse<BugDetails>> {
        return this.http.get<PageResponse<BugDetails>>(
            `${this.apiUrl}?page=${page}&size=${size}`,
        );
    }

    getAllForKanban(): Observable<PageResponse<BugDetails>> {
        return this.http.get<PageResponse<BugDetails>>(
            `${this.apiUrl}?page=0&size=100`,
        );
    }

    getBug(id: number): Observable<BugDetails> {
        return this.http.get<BugDetails>(`${this.apiUrl}/${id}`);
    }

    createBug(request: CreateBugRequest): Observable<BugDetails> {
        return this.http.post<BugDetails>(this.apiUrl, request);
    }

    updateStatus(id: number, status: BugStatus): Observable<BugDetails> {
        return this.http.patch<BugDetails>(`${this.apiUrl}/${id}/status`, {
            status,
        });
    }
}
