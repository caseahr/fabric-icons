import { Component } from '@angular/core';
import { FabricIcons } from '../data/icons';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Observable, of, Subject, switchMap } from 'rxjs';
import { startWith } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  icons: any[] = FabricIcons;
  filteredIcons: Observable<any[]>;

  searchTerm: string = '';
  copyIconCssClass: string = 'ms-Icon ms-Icon--Copy';
  searchTermSubject = new Subject<string>();
  onKeyUp(e: any) {
    this.searchTermSubject.next(this.searchTerm)
  }

  constructor() {
    this.filteredIcons = this.searchTermSubject.pipe(
      startWith(''),      
      debounceTime(300),
      distinctUntilChanged(), 
      switchMap((term: string) => this.filterData(term))
    );
  }

  selectedItem: any = null;
  
  selectItem(item: any) {
    this.selectedItem = `ms-Icon ms-Icon--${item.name}`;
  }

  filterData(term: string): Observable<any[]> {
    if (!term.trim()) {
      return of([...this.icons]); // Return all users if search term is empty
    }
    const lowerCaseTerm = term.toLowerCase();
    return of(this.icons.filter(icon =>
      icon.name.toLowerCase().includes(lowerCaseTerm)
    ));
  }
  copyAnimation() {
    if (!this.selectedItem) {
      return;
    }
    this.copyIconCssClass = 'ms-Icon ms-Icon--CheckMark';
    setTimeout(() => {
      this.copyIconCssClass = 'ms-Icon ms-Icon--Copy';
    }, 2000);
  }
}
