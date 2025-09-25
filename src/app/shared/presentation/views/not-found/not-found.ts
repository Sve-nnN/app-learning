import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-not-found',
  imports: [TranslatePipe, MatButton],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css'
})
export class NotFound {

  protected invalidPath: string = '';
  private route: ActivatedRoute=inject(ActivatedRoute);
  private router: Router =inject(Router);
  ngOnInit(){
    this.invalidPath=this.route.snapshot.url.map(segment=>segment.path).join('/');

  }
  protected navigateToHome(){
    this.router.navigate(['/']).then();
  }
}