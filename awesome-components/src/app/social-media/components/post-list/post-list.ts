import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Post } from '../../models/post.model';
import { OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostListItem } from '../post-list-item/post-list-item';


@Component({
  selector: 'app-post-list',
  imports: [ CommonModule,PostListItem ],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css'
})
export class PostList implements OnInit {
  posts$!: Observable<Post[]>;

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.posts$ = this.route.data.pipe(
      map(data => data['posts'])
    );
  }

}
