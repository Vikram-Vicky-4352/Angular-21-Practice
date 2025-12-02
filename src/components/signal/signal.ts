import { Component, Signal, signal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.html',
  styleUrl: './signal.css',
})
export class SignalComponent {

  courseName = signal('Angular v-21 Full Course');
  rollNo = signal(101);
  myName:Signal<string> = signal('John Doe');
  cityList = signal(["Delhi","Mumbai","Chennai"]);
  human = signal({name:'Alice',age:30,city:'New York'});

  /**
   *
   */
  constructor() {
    console.log("before : "+this.courseName());

    setTimeout(()=>{
      this.courseName.set(".Net Course");
      console.log("after : "+this.courseName());
    },3000);
    
  }

}
