import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class GestionServers {
    allServers = [
        {
            id: '1',
            name: "Ghassen Server",
            status: "offline"
        },
        {
            id: '2',
            name: "Nawress Server",
            status: "online"
        },
        {
            id: '3',
            name: "Nidhal Server",
            status: "offline"
        },
    ];

    getServerById(id) {
        return this.allServers.find(serv => serv.id == id)
    }
}
