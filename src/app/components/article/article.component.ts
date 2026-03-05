import { Component, Input, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonGrid, IonRow, IonCol,
  IonCard, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonImg, IonButton, IonIcon,
  ActionSheetController, ActionSheetButton, Platform
} from '@ionic/angular/standalone';
import { StorageService } from '../../services/storage-service';

import { Article } from '../../interfaces';
import { addIcons } from 'ionicons';
import { ellipsisVerticalOutline, browsers, bookmark, trash, shareOutline, heartOutline, closeOutline, heart } from 'ionicons/icons';

@Component({
  selector: 'app-article',
  templateUrl: './article.component.html',
  styleUrls: ['./article.component.scss'],
  standalone: true,
  imports: [
    NgFor, NgIf,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonGrid, IonRow, IonCol,
    IonCard, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonImg, IonButton, IonIcon
  ],
})
export class ArticleComponent implements OnInit {

  @Input() article!: Article;
  @Input() index!: number;

  constructor(
    private actionSheetCtrl: ActionSheetController,  // ← desde /standalone, no desde @ionic/angular
    private platform: Platform,
    private storageService: StorageService
    
  ) {
    addIcons({ ellipsisVerticalOutline, browsers, shareOutline, bookmark, trash, heartOutline, closeOutline, heart });
  }

  ngOnInit() {}

  openArticle() {
    window.open(this.article.url, '_blank');
  }

  async onOpenMenu(event: Event) {

    const articleInFavorites = this.storageService.articleInFavorites(this.article);

    event.stopPropagation();

    const normalBtns: ActionSheetButton[] = [
      {
          text: articleInFavorites ? 'Quitar de Favoritos' : 'Agregar a Favoritos',
          icon: articleInFavorites ? 'heart' : 'heart-outline',
          handler: () => this.onToggleFavorite()
        },
        {
          text: 'Cancelar',
          icon: 'close-outline',
          role: 'cancel',
          cssClass: 'secondary'
        },
    ]

    const shareBtn: ActionSheetButton = {
      text: 'Compartir',
      icon: 'share-outline',
      handler: () => this.onShareArticle()  
    }

    if(this.platform.is('capacitor')){
      normalBtns.unshift(shareBtn);
    }

    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Opciones',
      buttons: normalBtns
    });



    await actionSheet.present();
  }

  onShareArticle() {
    const { title, url } = this.article;

    if (navigator.share) {
      navigator.share({ title, url });
    } else {
      // fallback para navegadores que no soportan navigator.share
      window.open(url, '_blank');
    }
  }

  onToggleFavorite() {
    this.storageService.saveRemoveArticle(this.article);
  }
}