import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Professor } from 'src/app/models/professor';
import { AdminService } from 'src/app/services/admin.service';

@Component({
  selector: 'app-addprofessor',
  templateUrl: './addprofessor.component.html',
  styleUrls: ['./addprofessor.component.css']
})
export class AddprofessorComponent implements OnInit {

  professor = new Professor();
  msg = '';
  isLoading = false;

  constructor(
    private _adminService: AdminService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this.professor.gender = '';
  }

  addProfessor(): void {
    this.isLoading = true;
    this.msg = '';

    this._adminService.addProfessor(this.professor).subscribe(
      () => {
        this.isLoading = false;
        this._router.navigate(['/professorlist']);
      },
      error => {
        this.isLoading = false;
        this.msg = error.error?.message || `Instructor with ${this.professor.email} already exists or operation failed.`;
      }
    );
  }
}
