import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Wishlist } from 'src/app/models/wishlist';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-mywishlist',
  templateUrl: './mywishlist.component.html',
  styleUrls: ['./mywishlist.component.css']
})
export class MywishlistComponent implements OnInit {

  wishlist: Wishlist[] = [];
  loggedUser = '';
  currRole = '';
  isLoading = true;
  successMsg = '';
  errorMsg = '';

  constructor(private _service: UserService, private _router: Router) { }

  ngOnInit(): void {
    this.loggedUser = sessionStorage.getItem('loggedUser') || '';
    this.currRole = sessionStorage.getItem('ROLE') || '';
    this.loadWishlist();
  }

  loadWishlist(): void {
    this.isLoading = true;
    const obs = this.currRole === 'admin'
      ? this._service.getAllWishlist()
      : this._service.getWishlistByEmail(this.loggedUser);

    obs.subscribe(
      (data: Wishlist[]) => {
        this.wishlist = data;
        this.isLoading = false;
      },
      (err: any) => {
        this.errorMsg = 'Failed to load wishlist.';
        this.isLoading = false;
      }
    );
  }

  visitCourse(coursename: string): void {
    this._router.navigate(['/fullcourse', coursename]);
  }

  removeFromWishlist(item: Wishlist): void {
    this._service.removeFromWishlist(item.coursename, this.loggedUser).subscribe(
      () => {
        this.wishlist = this.wishlist.filter(w => w.coursename !== item.coursename || w.likeduser !== this.loggedUser);
        this.successMsg = `"${item.coursename}" removed from wishlist.`;
        setTimeout(() => this.successMsg = '', 3000);
      },
      (err: any) => {
        this.errorMsg = 'Failed to remove course from wishlist.';
        setTimeout(() => this.errorMsg = '', 3000);
      }
    );
  }

  openURL(url: string): void {
    window.open(url, '_blank');
  }
}
