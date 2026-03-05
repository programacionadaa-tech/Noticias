import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../../explore-container/explore-container.component';
import { StorageService } from '../../services/storage-service';
import { Article } from 'src/app/interfaces';

import { ArticleComponent } from "src/app/components/article/article.component";
import { ComponentsModule } from 'src/app/components/components-module';
@Component({
  selector: 'app-tab2',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, ExploreContainerComponent, ArticleComponent, ComponentsModule],
})
export class Tab3Page { 

  get articles(): Article[] {
    return this.storageService.getLocalArticles;
  }

  constructor(private storageService: StorageService) {}

}