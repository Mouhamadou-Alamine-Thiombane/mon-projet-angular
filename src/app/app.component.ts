import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layouts/private/header/header.component';
import {Observable, Subscriber, Subscription} from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnDestroy, OnInit {
  title = 'mon-projet-angular';
  letter: string = '';
  letter1: string = '';
  letter2: string = '';
  subscription1?:Subscription;
  subscription2?:Subscription;
  subscription3?:Subscription;
  helloObservable$?: Observable<string>;
  constructor(){
    const helloObservable$ = new Observable<string>((subscriber: Subscriber<string>) => {
      const message = 'Hello, Angular';
        for (let i = 0; i < message.length; i++) {
          setTimeout(() => {
            // next : permet d’émettre une valeur à tous les abonnés de l’observable
            subscriber.next(message[i]);
          }, 1000 * (i + 1));
        }
          setInterval(() => {
            subscriber.complete();
          }, 1000 * (message.length + 1)
        );
    });

    // Abonnement des observateurs à l'observable
    
  }
    ngOnInit(): void {
      // Declaration 
      const helloObserver1={
        next: (letter:string) => {
          this.letter = letter;
        },
        complete: () => {
          console.log("Observer 1 a recu toute les donnees");
        }
      };

    const helloObserver2={
      next: (letter:string) => {
        this.letter1 = letter;
      },
      complete: () => {
        console.log("Observer 2 a recu toute les donnees");
      }
    };


      this.subscription1 = this.helloObservable$!.subscribe(helloObserver1);
      this.subscription2 = this.helloObservable$!.subscribe(helloObserver2);
      this.subscription3 = this.helloObservable$!.subscribe({
      next: (letter:string) => {
        this.letter2 = letter;
      },
      complete: () => {
        console.log("Observer 3 a recu toute les donnees");
      }
      });
    }

    ngOnDestroy(): void {
      this.subscription1?.unsubscribe();
      this.subscription2?.unsubscribe();
      this.subscription3?.unsubscribe();
      console.log("Tous les abonnements ont été désabonnés");
    }
}
