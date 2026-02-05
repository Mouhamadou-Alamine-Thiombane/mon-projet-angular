import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DemandeListReponse, DemandeListRVModel } from '../../models/demande.model';
import { DemandeService } from '../services/demande.service';
import { DemandeRVFilterModel } from '../../models/demande.model';
import { FormsModule } from '@angular/forms';
//import { NgClass } from "../../../../../../node_modules/@angular/common/common_module.d-NEF7UaHr";
import { NgClass } from '@angular/common';


@Component({
  selector: 'app-list-demande',
  imports: [RouterLink, FormsModule, NgClass],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css'
})
export class ListDemandeComponent implements OnInit {
  title: string = "Mes Demandes de Rendez-vous";
  demandeResponse?:DemandeListReponse;
  filter:DemandeRVFilterModel = {
    specialite: '',
    statut: 'En attente',

  }

  constructor(private demandeService: DemandeService) { 
  }

  ngOnInit(): void {
    this.loadDemandes();
  }
  // onTape($event: any){
  //   this.title = $event.target.value;
  // }

  onFilterStatutChange(): void {
    this.loadDemandes();
  }

  private loadDemandes() {
    this.demandeResponse = this.demandeService.getDemandesRV(this.filter);
  }
  onFilterSpecialiteChange(): void {
    this.loadDemandes();
  }

}
