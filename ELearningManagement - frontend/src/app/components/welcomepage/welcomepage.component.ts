import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcomepage',
  templateUrl: './welcomepage.component.html',
  styleUrls: ['./welcomepage.component.css']
})
export class WelcomepageComponent implements OnInit {

  activeAccordion = 0;

  features = [
    {
      index: '01',
      title: 'Interactive Video & Web Curriculum',
      desc: 'Seamlessly transition between YouTube video lessons with curated chapters and interactive website tutorials designed for hands-on mastery.'
    },
    {
      index: '02',
      title: 'Role-Differentiated Ecosystem',
      desc: 'Dedicated portals for Students, Instructors, and Administrators with granular security, verification workflows, and personalized dashboards.'
    },
    {
      index: '03',
      title: 'Curriculum & Chapter Builder',
      desc: 'Instructors can easily upload multi-part courses with module-by-module breakdown, downloadable resources, and lecture notes.'
    },
    {
      index: '04',
      title: 'Student Study Workspace',
      desc: 'Learners enjoy an embedded distraction-free player, real-time course progress tracking, interactive note-taking, and active Q&A forums.'
    }
  ];

  constructor(private _router: Router) { }

  ngOnInit(): void {
  }

  toggleAccordion(index: number): void {
    this.activeAccordion = this.activeAccordion === index ? -1 : index;
  }

  navigateToLogin(role?: string): void {
    this._router.navigate(['/login']);
  }
}
