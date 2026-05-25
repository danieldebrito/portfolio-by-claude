import { Component } from '@angular/core';
import { Navbar } from './layouts/navbar/navbar';
import { Hero} from './features/hero/hero';
import { Projects } from './features/projects/projects';
import { About } from './features/about/about';
import { Contact } from './features/contact/contact';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Projects, About, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}