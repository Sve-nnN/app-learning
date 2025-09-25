import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatToolbar } from '@angular/material/toolbar';
import { MatIcon } from '@angular/material/icon';
import { MatSidenav } from '@angular/material/sidenav';
import { MatList } from '@angular/material/list';
import { MatDivider } from '@angular/material/divider';
import { MatToolbarRow } from '@angular/material/toolbar';
import { Language } from '../language/language';





@Component({
  selector: 'app-header',
  imports: [TranslatePipe, RouterLink, RouterLinkActive,
    MatButton, MatToolbar, MatIcon, MatSidenav, MatList, MatDivider, MatToolbarRow, Language
  ],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  options=[
    {link:'/', label:'option.home'},
    {link:'/about', label:'option.about'},
  ]
}
