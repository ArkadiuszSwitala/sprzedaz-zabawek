import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHeart, faMessage, faConciergeBell, faUserCog, faAngleDown } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-top',
  imports: [RouterLink, FontAwesomeModule],
  templateUrl: './top.html',
  styleUrl: './top.scss',
})
export class Top {
  faHeart = faHeart;
  faMessage = faMessage;
  faConciergeBell = faConciergeBell;
  faUserCog = faUserCog;
  faAngleDown = faAngleDown;
}
