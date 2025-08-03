import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { SinistreListComponent } from './components/sinistre-list/sinistre-list.component';
import { SinistreFormComponent } from './components/sinistre-form/sinistre-form.component';

@NgModule({
  declarations: [
    AppComponent,
    SinistreListComponent,
    SinistreFormComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }