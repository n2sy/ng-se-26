import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListServers } from './list-servers/list-servers';
import { InfoServer } from './info-server/info-server';
import { EditServer } from './edit-server/edit-server';
import { GestionServers } from './gestion-servers';
import { SUB_ROUTING } from './sub.routing';

@NgModule({
    declarations: [ListServers, InfoServer, EditServer],
    imports: [CommonModule, SUB_ROUTING],
    // providers: []
})
export class SubModule { }
