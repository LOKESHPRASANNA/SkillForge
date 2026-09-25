import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Chapter } from 'src/app/models/chapter';
import { Course } from 'src/app/models/course';
import { ProfessorService } from 'src/app/services/professor.service';

export interface ChapterDraft {
  name: string;
  id: string;
}

@Component({
  selector: 'app-addchapter',
  templateUrl: './addchapter.component.html',
  styleUrls: ['./addchapter.component.css']
})
export class AddchapterComponent implements OnInit {

  chapter = new Chapter();
  coursenames: Observable<Course[]> | undefined;
  chapterDrafts: ChapterDraft[] = [
    { name: '', id: '' }
  ];

  msg = '';
  isLoading = false;

  constructor(
    private _router: Router,
    private _route: ActivatedRoute,
    private _service: ProfessorService
  ) {}

  ngOnInit(): void {
    this.coursenames = this._service.getCourseListNames();

    this._route.queryParams.subscribe(params => {
      if (params['courseName']) {
        this.chapter.coursename = params['courseName'];
      }
    });
  }

  addChapterRow(): void {
    if (this.chapterDrafts.length < 8) {
      this.chapterDrafts.push({ name: '', id: '' });
    }
  }

  removeChapterRow(index: number): void {
    if (this.chapterDrafts.length > 1) {
      this.chapterDrafts.splice(index, 1);
    }
  }

  saveChapters(): void {
    if (!this.chapter.coursename || this.chapter.coursename === 'default') {
      this.msg = 'Please select a course name.';
      return;
    }

    this.isLoading = true;
    this.msg = '';

    // Map drafts into Chapter model fields
    this.chapter.chapter1name = this.chapterDrafts[0]?.name || '';
    this.chapter.chapter1id = this.chapterDrafts[0]?.id || '';
    this.chapter.chapter2name = this.chapterDrafts[1]?.name || '';
    this.chapter.chapter2id = this.chapterDrafts[1]?.id || '';
    this.chapter.chapter3name = this.chapterDrafts[2]?.name || '';
    this.chapter.chapter3id = this.chapterDrafts[2]?.id || '';
    this.chapter.chapter4name = this.chapterDrafts[3]?.name || '';
    this.chapter.chapter4id = this.chapterDrafts[3]?.id || '';
    this.chapter.chapter5name = this.chapterDrafts[4]?.name || '';
    this.chapter.chapter5id = this.chapterDrafts[4]?.id || '';
    this.chapter.chapter6name = this.chapterDrafts[5]?.name || '';
    this.chapter.chapter6id = this.chapterDrafts[5]?.id || '';
    this.chapter.chapter7name = this.chapterDrafts[6]?.name || '';
    this.chapter.chapter7id = this.chapterDrafts[6]?.id || '';
    this.chapter.chapter8name = this.chapterDrafts[7]?.name || '';
    this.chapter.chapter8id = this.chapterDrafts[7]?.id || '';

    this._service.addNewChapters(this.chapter).subscribe(
      () => {
        this.isLoading = false;
        this._router.navigate(['/professordashboard']);
      },
      error => {
        this.isLoading = false;
        this.msg = error.error?.message || 'Failed to save chapters. Please try again.';
      }
    );
  }
}
