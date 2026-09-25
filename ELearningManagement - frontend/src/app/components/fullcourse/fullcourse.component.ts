import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Chapter } from 'src/app/models/chapter';
import { Course } from 'src/app/models/course';
import { UserService } from 'src/app/services/user.service';

export interface ChapterItem {
  index: number;
  name: string;
  videoId: string;
  completed: boolean;
}

export interface NoteItem {
  id: string;
  text: string;
  timestamp: string;
}

export interface QAItem {
  id: string;
  author: string;
  question: string;
  timestamp: string;
}

@Component({
  selector: 'app-fullcourse',
  templateUrl: './fullcourse.component.html',
  styleUrls: ['./fullcourse.component.css']
})
export class FullcourseComponent implements OnInit {

  courseName = '';
  course: Course | null = null;
  video = '';
  activeChapterIndex = 0;
  chapterList: ChapterItem[] = [];

  activeTab: 'overview' | 'qa' | 'downloads' | 'notes' | 'announcements' = 'overview';

  // Notes
  newNoteText = '';
  notes: NoteItem[] = [];

  // Q&A
  newQuestionText = '';
  questions: QAItem[] = [
    {
      id: '1',
      author: 'Alex',
      question: 'Is there a prerequisite course recommended before starting these advanced modules?',
      timestamp: '2 days ago'
    }
  ];

  isLoading = true;

  constructor(
    private _service: UserService,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.courseName = this.activatedRoute.snapshot.params['coursename'];

    const target = 'https://www.youtube.com/iframe_api';
    if (!this.isScriptLoaded(target)) {
      const tag = document.createElement('script');
      tag.src = target;
      document.body.appendChild(tag);
    }

    this.loadCourseData();
    this.loadSavedNotes();
  }

  isScriptLoaded(target: string): boolean {
    return !!document.querySelector(`script[src="${target}"]`);
  }

  loadCourseData(): void {
    this.isLoading = true;
    this._service.getCourseListByName(this.courseName).subscribe(
      courses => {
        if (courses && courses.length > 0) {
          this.course = courses[0];
          if (this.course && !this.video && this.course.youtubeurl) {
            this.video = this.course.youtubeurl;
          }
        }
      },
      () => {}
    );

    this._service.getChappterListByCourseName(this.courseName).subscribe(
      (chapters: Chapter[]) => {
        this.isLoading = false;
        if (chapters && chapters.length > 0) {
          const c = chapters[0];
          this.buildChapterList(c);
        }
      },
      () => {
        this.isLoading = false;
      }
    );
  }

  buildChapterList(c: Chapter): void {
    const list: ChapterItem[] = [];
    const fields = [
      { name: c.chapter1name, id: c.chapter1id },
      { name: c.chapter2name, id: c.chapter2id },
      { name: c.chapter3name, id: c.chapter3id },
      { name: c.chapter4name, id: c.chapter4id },
      { name: c.chapter5name, id: c.chapter5id },
      { name: c.chapter6name, id: c.chapter6id },
      { name: c.chapter7name, id: c.chapter7id },
      { name: c.chapter8name, id: c.chapter8id }
    ];

    fields.forEach((item, idx) => {
      if (item.name && item.name.trim() !== '') {
        list.push({
          index: idx,
          name: item.name,
          videoId: item.id || '',
          completed: false
        });
      }
    });

    this.chapterList = list;
    if (list.length > 0) {
      this.selectChapter(list[0], 0);
    }
  }

  selectChapter(ch: ChapterItem, index: number): void {
    this.activeChapterIndex = index;
    if (ch.videoId) {
      this.video = ch.videoId;
    }
    ch.completed = true;
  }

  get progressPercentage(): number {
    if (this.chapterList.length === 0) return 0;
    const completed = this.chapterList.filter(c => c.completed).length;
    return Math.round((completed / this.chapterList.length) * 100);
  }

  setTab(tab: 'overview' | 'qa' | 'downloads' | 'notes' | 'announcements'): void {
    this.activeTab = tab;
  }

  // Notes
  loadSavedNotes(): void {
    try {
      const saved = localStorage.getItem(`notes_${this.courseName}`);
      if (saved) {
        this.notes = JSON.parse(saved);
      }
    } catch (e) {}
  }

  saveNote(): void {
    if (!this.newNoteText.trim()) return;
    const newNote: NoteItem = {
      id: Date.now().toString(),
      text: this.newNoteText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ', ' + new Date().toLocaleDateString()
    };
    this.notes.unshift(newNote);
    this.newNoteText = '';
    try {
      localStorage.setItem(`notes_${this.courseName}`, JSON.stringify(this.notes));
    } catch (e) {}
  }

  deleteNote(id: string): void {
    this.notes = this.notes.filter(n => n.id !== id);
    try {
      localStorage.setItem(`notes_${this.courseName}`, JSON.stringify(this.notes));
    } catch (e) {}
  }

  // Q&A
  postQuestion(): void {
    if (!this.newQuestionText.trim()) return;
    const user = sessionStorage.getItem('loggedUser') || 'Anonymous';
    this.questions.unshift({
      id: Date.now().toString(),
      author: user.split('@')[0],
      question: this.newQuestionText.trim(),
      timestamp: 'Just now'
    });
    this.newQuestionText = '';
  }

  downloadResource(): void {
    alert('Course documentation and learning resources download initiated.');
  }
}
