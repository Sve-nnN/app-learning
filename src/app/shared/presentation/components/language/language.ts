import { Component } from '@angular/core';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { TranslateService } from '@ngx-translate/core';
import { inject } from '@angular/core';

@Component({
  selector: 'app-language',
  imports: [ MatButtonToggle, MatButtonToggleGroup ],
  templateUrl: './language.html',
  styleUrl: './language.css'
})
export class Language {
  protected currentLang = 'en';
  protected languages = ['en', 'es'];
  private translate: TranslateService;
  constructor(){
    this.translate=inject(TranslateService);
    this.currentLang=this.translate.getCurrentLang();
  }
  useLanguage(language:string){
    this.translate.use(language);
    this.currentLang=language;
  }
}
