import { Component, signal } from "@angular/core";


@Component({
  templateUrl: './counter-page.component.html',
  styles: [`
    button {
      padding: 5px;
      margin: 5px 10px;
      width: 75px;
    }
  `],
})

export class CounterPageComponent {
  counter = 11;
  counterSignal = signal(10);
  increaseBy(value:number){
  this.counterSignal.update(current => current + value);

    if (this.counter == 5 ) {
      console.log('menos 5')
    } else if (this.counter == 10) {
      console.log('menos 10');
    } if (this.counter == 0 && value < 0 ){
        console.log('no hay menor de cero');
        this.counter = 0;
    }  else {
      console.log('normal');
      this.counter+= value;
      }
    }

    //  this.counter == 0 && value < 0 ? console.log('no acepta negativos')
    //   : this.counter+= value;


   resetCounter(){
    this.counter= 0;
    this.counterSignal =  signal(0);
  }
 }


