import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { BugDetails } from '../../models/bug.model';
import { BugService } from '../../services/bug.service';

type BugListStatus = 'loading' | 'empty' | 'error' | 'loaded';

@Component({
    standalone: true,
    selector: 'app-bug-list-page',
    imports: [CommonModule, RouterLink],
    templateUrl: './bug-list.page.html',
    styleUrl: './bug-list.page.css',
})
export class BugListPage {
    status = signal<BugListStatus>('loading');
    bugs = signal<BugDetails[]>([]);

    currentPage = signal(0);
    totalPages = signal(0);

    readonly pageSize = 10;

    constructor(private bugService: BugService) {
        this.load();
    }

    load() {
        this.status.set('loading');

        this.bugService.getBugs(this.currentPage(), this.pageSize).subscribe({
            next: res => {
                this.bugs.set(res.content);
                this.totalPages.set(res.totalPages);

                if (res.content.length === 0) {
                    this.status.set('empty');
                } else {
                    this.status.set('loaded');
                }
            },
            error: () => {
                this.status.set('error');
            },
        });
    }

    nextPage() {
        if (this.currentPage() < this.totalPages() - 1) {
            this.currentPage.update(p => p + 1);
            this.load();
        }
    }

    prevPage() {
        if (this.currentPage() > 0) {
            this.currentPage.update(p => p - 1);
            this.load();
        }
    }
}
