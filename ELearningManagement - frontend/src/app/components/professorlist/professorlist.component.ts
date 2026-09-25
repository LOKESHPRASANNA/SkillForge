import { Component, OnInit } from '@angular/core';
import { Professor } from 'src/app/models/professor';
import { ProfessorService } from 'src/app/services/professor.service';

@Component({
  selector: 'app-professorlist',
  templateUrl: './professorlist.component.html',
  styleUrls: ['./professorlist.component.css']
})
export class ProfessorlistComponent implements OnInit {

  professors: Professor[] = [];
  filteredProfessors: Professor[] = [];
  searchTerm = '';
  selectedDepartment = 'ALL';
  departments: string[] = [];

  loggedUser = '';
  currRole = '';
  isLoading = true;

  constructor(private _service: ProfessorService) { }

  ngOnInit(): void {
    this.loggedUser = sessionStorage.getItem('loggedUser') || '';
    this.currRole = sessionStorage.getItem('ROLE') || '';

    this.loadProfessors();
  }

  loadProfessors(): void {
    this.isLoading = true;
    this._service.getProfessorList().subscribe(
      (data: Professor[]) => {
        this.professors = data || [];
        // Extract unique departments
        const deptSet = new Set<string>();
        this.professors.forEach(p => {
          if (p.department) deptSet.add(p.department);
        });
        this.departments = Array.from(deptSet);
        this.applyFilter();
        this.isLoading = false;
      },
      () => {
        this.isLoading = false;
      }
    );
  }

  applyFilter(): void {
    this.filteredProfessors = this.professors.filter(prof => {
      const matchesSearch = !this.searchTerm ||
        (prof.professorname && prof.professorname.toLowerCase().includes(this.searchTerm.toLowerCase())) ||
        (prof.institutionname && prof.institutionname.toLowerCase().includes(this.searchTerm.toLowerCase())) ||
        (prof.department && prof.department.toLowerCase().includes(this.searchTerm.toLowerCase()));

      const matchesDept = this.selectedDepartment === 'ALL' ||
        (prof.department === this.selectedDepartment);

      return matchesSearch && matchesDept;
    });
  }

  onSearchChange(): void {
    this.applyFilter();
  }

  setDepartment(dept: string): void {
    this.selectedDepartment = dept;
    this.applyFilter();
  }
}
