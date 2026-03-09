import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable, catchError, map, of, startWith } from 'rxjs';

import { BugService } from '../../services/bug.service';
import { BugDetails } from '../../models/bug.model';
import { BUG_STATUSES, BugStatus } from '../../models/bug-status';

type BugDetailsState =
    | { status: 'loading' }
    | { status: 'not-found' }
    | { status: 'error' }
    | { status: 'loaded'; bug: BugDetails };

@Component({
    standalone: true,
    selector: 'app-bug-details-page',
    imports: [CommonModule, RouterLink],
    templateUrl: './bug-details.page.html',
    styleUrl: './bug-details.page.css',
})
export class BugDetailsPage {
    state$: Observable<BugDetailsState>;
    bugId: number;
    statuses = BUG_STATUSES;

    constructor(
        private route: ActivatedRoute,
        private bugService: BugService,
    ) {
        this.bugId = Number(this.route.snapshot.paramMap.get('id'));

        this.state$ = this.bugService.getBug(this.bugId).pipe(
            map(bug => ({ status: 'loaded', bug }) as const),
            startWith({ status: 'loading' } as const),
            catchError(err => {
                if (err.status === 404) {
                    return of({ status: 'not-found' } as const);
                }
                return of({ status: 'error' } as const);
            }),
        );
    }

    updateStatus(status: BugStatus) {
        this.state$ = this.bugService.updateStatus(this.bugId, status).pipe(
            map(bug => ({ status: 'loaded', bug }) as const),
            startWith({ status: 'loading' } as const),
            catchError(() => of({ status: 'error' } as const)),
        );
    }
}
