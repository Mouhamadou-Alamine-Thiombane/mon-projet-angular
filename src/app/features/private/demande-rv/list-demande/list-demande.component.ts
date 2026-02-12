import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DemandeListReponse, DemandeListRVModel } from '../../models/demande.model';
import { DemandeService } from '../services/demande.service';
import { DemandeRVFilterModel } from '../../models/demande.model';
import { FormsModule } from '@angular/forms';
//import { NgClass } from "../../../../../../node_modules/@angular/common/common_module.d-NEF7UaHr";
import { NgClass } from '@angular/common';
import { CommonModule } from '@angular/common';
import { OnDestroy } from '@angular/core';


@Component({
  selector: 'app-list-demande',
  imports: [RouterLink, FormsModule, CommonModule, NgClass],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css'
})
export class ListDemandeComponent implements OnInit, OnDestroy {
  title: string = "Mes Demandes de Rendez-vous";
  demandeResponse?:DemandeListReponse;
  filter:DemandeRVFilterModel = {
    specialite: '',
    statut: 'En attente',
  }

  constructor(private demandeService: DemandeService) { 
  }
  ngOnDestroy(): void {
    alert("ListDemandeComponent destroyed");
  }

  ngOnInit(): void {
    this.loadDemandes();
  }
  // onTape($event: any){
  //   this.title = $event.target.value;
  // }

  onFilterStatutAndSpecialiteChange(): void {
    this.loadDemandes();
  }

  private loadDemandes() {
    this.demandeResponse = this.demandeService.getDemandesRV(this.filter);
  }
  
  onPageChange(page: number): void {
    this.filter.page = page;
    this.loadDemandes();
  }

  get desactivePrecedent(): boolean {
    return !(this.demandeResponse!=undefined && this.demandeResponse.currentPage > 1);
  }

  get desactiveSuivant(): boolean {
    return !(this.demandeResponse!=undefined && this.demandeResponse.currentPage < this.demandeResponse.totalPages);
  }


}
