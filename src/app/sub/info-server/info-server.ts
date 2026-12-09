import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { GestionServers } from '../gestion-servers';

@Component({
    selector: 'app-info-server',
    templateUrl: './info-server.html',
    styleUrl: './info-server.css',
    standalone: false

})
export class InfoServer {
    private activatedRoute = inject(ActivatedRoute);
    private gestionServerService = inject(GestionServers);
    oneServer: any;
    disableEditButton = signal(true);

    ngOnInit() {
        this.activatedRoute.paramMap.subscribe({
            next: (data: ParamMap) => {
                this.oneServer = this.gestionServerService.getServerById(data.get("id"))
            }
        });


        this.activatedRoute.queryParamMap.subscribe({
            next: (qp) => {
                if (qp.get('allowEdit') == '1')

                    this.disableEditButton.set(false)
                else
                    this.disableEditButton.set(true)

            }
        })
    }
}
