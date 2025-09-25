import { Component, signal } from '@angular/core';
import { Layout } from './shared/presentation/components/layout/layout';
import { TranslateService } from '@ngx-translate/core';
import { inject } from '@angular/core'; 

@Component({
  selector: 'app-root',
  imports: [Layout],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app-learning');

  private translate: TranslateService;
  constructor(){
    this.translate=inject(TranslateService);
    this.translate.addLangs(['en','es']);
    this.translate.use('en');
  }
}
