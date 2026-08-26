import { Component, signal, computed } from '@angular/core';

@Component({
  standalone: true,
  templateUrl: './hero-page.component.html',
})
export class HeroPageComponent {

  name = signal('Iron Man');
  age = signal(45);

  getHeroDescription() {
    return `${this.name()} - ${this.age()}`;
  }

  changeHero() {
    this.name.set('Spider-Man');
    this.age.set(22);
  }

  changeAge() {
    this.age.set(60);
  }

  resetForm() {
    this.name.set('Iron Man');
    this.age.set(45);
  }

  capitalizedName = computed(() => this.name().toUpperCase());


}
