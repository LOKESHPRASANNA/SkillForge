import { Component, OnInit } from '@angular/core';
import { Professor } from 'src/app/models/professor';
import { ProfessorService } from 'src/app/services/professor.service';

@Component({
  selector: 'app-approvalstatus',
  templateUrl: './approvalstatus.component.html',
  styleUrls: ['./approvalstatus.component.css']
})
export class ApprovalstatusComponent implements OnInit {

  currRole = '';
  loggedUser = '';
  isAdmin = false;
  isProfessor = false;

  professors: Professor[] = [];
  myStatus: Professor | null = null;
  isLoading = true;
  actionInProgress: { [email: string]: boolean } = {};
  message = '';
  messageType: 'success' | 'error' = 'success';

  constructor(private _service: ProfessorService) { }

  ngOnInit(): void {
    this.loggedUser = sessionStorage.getItem('loggedUser') || '';
    this.currRole = (sessionStorage.getItem('ROLE') || '').toLowerCase();
    this.isAdmin = this.currRole === 'admin';
    this.isProfessor = this.currRole === 'professor';

    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    if (this.isAdmin) {
      this._service.getProfessorList().subscribe(
        (data: Professor[]) => {
          this.professors = data;
          this.isLoading = false;
        },
        err => {
          this.showMessage('Failed to load instructor list', 'error');
          this.isLoading = false;
        }
      );
    } else if (this.isProfessor) {
      this._service.getProfessorListByEmail(this.loggedUser).subscribe(
        (data: Professor[]) => {
          this.professors = data;
          if (data && data.length > 0) {
            this.myStatus = data[0];
          }
          this.isLoading = false;
        },
        err => {
          this.showMessage('Failed to load your profile status', 'error');
          this.isLoading = false;
        }
      );
    } else {
      this.isLoading = false;
    }
  }

  acceptRequest(professor: Professor): void {
    const email = professor.email;
    this.actionInProgress[email] = true;
    this._service.acceptRequestForProfessorApproval(email).subscribe(
      () => {
        professor.status = 'accept';
        this.actionInProgress[email] = false;
        this.showMessage(`Instructor ${professor.professorname} approved successfully!`, 'success');
      },
      err => {
        this.actionInProgress[email] = false;
        this.showMessage(`Failed to approve ${professor.professorname}`, 'error');
      }
    );
  }

  rejectRequest(professor: Professor): void {
    const email = professor.email;
    this.actionInProgress[email] = true;
    this._service.rejectRequestForProfessorApproval(email).subscribe(
      () => {
        professor.status = 'reject';
        this.actionInProgress[email] = false;
        this.showMessage(`Instructor ${professor.professorname} has been rejected.`, 'success');
      },
      err => {
        this.actionInProgress[email] = false;
        this.showMessage(`Failed to reject ${professor.professorname}`, 'error');
      }
    );
  }

  private showMessage(msg: string, type: 'success' | 'error'): void {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => {
      this.message = '';
    }, 4000);
  }
}
