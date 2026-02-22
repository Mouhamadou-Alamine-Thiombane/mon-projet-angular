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
import { DemandeMockService } from '../services/demande.mock.service';
import { Observable, Subscription } from 'rxjs';
import { ChangeDetectionStrategy } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';



@Component({
  selector: 'app-list-demande',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListDemandeComponent implements OnInit, OnDestroy {
  title: string = "Mes Demandes de Rendez-vous";
  demandeResponse?:DemandeListReponse;
  private subscription?:Subscription; 
  filter:DemandeRVFilterModel = {
    specialite: '',
    statut: 'En attente',
  }

  constructor(private demandeService: DemandeMockService , private cdr: ChangeDetectorRef) { 
  }
  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
  ngOnInit(): void {
    this.loadDemandes();
  }
  private loadDemandes(): void {
    let demandes$:Observable<DemandeListReponse> = this.demandeService.getDemandesRV(this.filter);
    demandes$.subscribe({
      next: (data:DemandeListReponse) => {
        this.demandeResponse = data;
        this.cdr.markForCheck();
      },
      error: (err) =>{
        console.error("Erreur lors de la récupération des demandes de RV : ", err);
      },
      complete: () =>{
        console.log("Récupération des demandes de RV terminée.");
      }
    });
      
  }

  onFilterStatutAndSpecialiteChange(): void {
    this.loadDemandes();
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
