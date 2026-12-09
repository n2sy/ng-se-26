import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { GestionServers } from '../gestion-servers';

@Component({
    selector: 'app-edit-server',
    templateUrl: './edit-server.html',
    styleUrl: './edit-server.css',
    standalone: false
})
export class EditServer {
    private activatedRoute = inject(ActivatedRoute);
    private gestionServerService = inject(GestionServers);

    serverToUpdate: any;

    ngOnInit() {
        this.activatedRoute.paramMap.subscribe({
            next: (data: ParamMap) => {
                this.serverToUpdate = this.gestionServerService.getServerById(data.get("id"))
            }
        });

    }
}

