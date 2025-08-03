import { Component, OnInit } from '@angular/core';
import { SinistreService } from '../../services/sinistre.service';
import { Sinistre } from '../../models/sinistre.model';

@Component({
  selector: 'app-sinistre-list',
  templateUrl: './sinistre-list.component.html',
  styleUrls: ['./sinistre-list.component.css']
})
export class SinistreListComponent implements OnInit {
  sinistres: Sinistre[] = [];

  constructor(private sinistreService: SinistreService) {}

  ngOnInit(): void {
    this.loadSinistres();
  }

  loadSinistres(): void {
    this.sinistreService.getSinistres().subscribe((data: Sinistre[]) => {
      this.sinistres = data;
    });
  }
}