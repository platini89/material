import { Component } from '@angular/core';
import { Input } from '@angular/core';
import { Post } from '../../models/post.model';
import { CommonModule } from '@angular/common';
import { OnInit } from '@angular/core';
import { MatCard,MatCardHeader, MatCardImage,MatCardSubtitle,MatCardTitle ,MatCardContent} from '@angular/material/card';

@Component({
  selector: 'app-post-list-item',
  imports: [ CommonModule,MatCard,MatCardHeader,MatCardImage,
              MatCardSubtitle,MatCardTitle,MatCardContent ],
  templateUrl: './post-list-item.html',
  styleUrl: './post-list-item.css'
})
export class PostListItem implements OnInit {

  // Propriété d'entrée pour recevoir les données du post par le composant parent
  @Input() post!: Post;

  ngOnInit(): void {
    // Initialisation ou logique supplémentaire si nécessaire
  }
}
