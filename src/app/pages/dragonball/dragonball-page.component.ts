import { Component, signal } from '@angular/core';

interface Character{
  id: number;
  name:string;
  power:number;
}

@Component({
  templateUrl: './dragonball-page.component.html',
})

export class DragonballPageComponent {


 name = signal('');
 power = signal(0);

  characters= signal<Character[]>([
   {id: 1, name: 'Goku', power:9001},
   //{id: 1, name: 'Vegeta', power:8000},
   //{id: 1, name: 'Picoro', power:3000},
   //{id: 1, name: 'Yamcha', power:500},

  ]);

txtPower: any;

addCharacter() {
   if (!this.name() || !this.power() || this.power() <= 0) {
    return;
   }

   const newCharacter: Character = {
     id: this.characters().length + 1,
     name: this.name(),
     power: this.power(),
  };

 // this.characters().push(newCharacter); forma no recomendada

  this.characters.update((list)=> [... list, newCharacter]);
  this.resetFields();
   }
   resetFields(){
    this.name.set('');
    this.power.set(0);

   }
}


