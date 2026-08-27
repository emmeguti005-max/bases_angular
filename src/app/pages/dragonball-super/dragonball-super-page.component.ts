import { Component, inject, signal } from '@angular/core';
import { CharacterListComponent } from '../../components/shared/dragonball/character-list/character-list.component';
import { CharacterAddComponent } from "../../components/shared/dragonball/character-add/character-add.component";
//import { Character } from '../../interfaces/character.interface';
import { DragonballService } from '../../services/dragonball.service';


interface Character{
  id: number;
  name:string;
  power:number;
}

@Component({
  templateUrl: './dragonball-super-page.component.html',
  selector: 'dragonball-super',
  imports: [CharacterListComponent, CharacterAddComponent],
})

export class DragonballSuperPageComponent {

 public dragonballService = inject(DragonballService)



}


