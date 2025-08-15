import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { ContentPageRoutingModule } from './content-routing.module';
import { ContentPage } from './content.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, ContentPageRoutingModule, ContentPage],
  // no declarations array when the page is standalone
})
export class ContentPageModule {}