import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BugKanbanItem } from '../../models/bug.model';
import { RouterLink } from '@angular/router';

import { BUG_STATUSES, BugStatus } from '../../models/bug-status';
import { BugService } from '../../services/bug.service';

@Component({
    standalone: true,
    selector: 'app-kanban-page',
    imports: [CommonModule, RouterLink],
    templateUrl: './kanban.page.html',
    styleUrl: './kanban.page.css',
})
export class KanbanPage {
    statuses = BUG_STATUSES;

    draggingBugId = signal<number | null>(null);
    dragOverStatus = signal<BugStatus | null>(null);

    bugs = signal<BugKanbanItem[]>([]);

    bugsByStatus = computed<Record<BugStatus, BugKanbanItem[]>>(() => {
        const grouped = {} as Record<BugStatus, BugKanbanItem[]>;

        for (const status of this.statuses) {
            grouped[status] = [];
        }

        for (const bug of this.bugs()) {
            grouped[bug.status].push(bug);
        }

        return grouped;
    });

    constructor(private bugService: BugService) {
        this.load();
    }

    load() {
        this.bugService.getAllForKanban().subscribe(res => {
            this.bugs.set(res.content);
        });
    }

    move(id: number, status: BugStatus) {
        this.bugService.updateStatus(id, status).subscribe(() => this.load());
    }

    onDragStart(bugId: number) {
        this.draggingBugId.set(bugId);
    }

    onDragEnd() {
        this.draggingBugId.set(null);
    }

    onColumnDragOver(event: DragEvent, status: BugStatus) {
        event.preventDefault();
        this.dragOverStatus.set(status);
    }

    onColumnDragLeave() {
        this.dragOverStatus.set(null);
    }

    onColumnDrop(targetStatus: BugStatus) {
        const bugId = this.draggingBugId();
        if (!bugId) return;

        this.bugs.update(bugs => {
            const dragged = bugs.find(b => b.id === bugId);
            if (!dragged) return bugs;

            const withoutDragged = bugs.filter(b => b.id !== bugId);
            return [...withoutDragged, { ...dragged, status: targetStatus }];
        });

        this.bugService.updateStatus(bugId, targetStatus).subscribe({
            error: () => this.load(),
        });

        this.draggingBugId.set(null);
        this.dragOverStatus.set(null);
    }
}
