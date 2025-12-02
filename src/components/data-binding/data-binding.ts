import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SignalComponent } from '../signal/signal';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  courseName ="Angualr v-21 Full Course";
  cityName ="New York";
  className ="primary";
  inputType:string = "text";
  checkBox:string = "checkbox";
  
  /**
   *
   */
  constructor() {

    console.log("before : "+this.courseName);
    setTimeout(()=>{
      this.courseName = ".Net Course";
      console.log("after : "+this.courseName); 

    },3000);
  }

  showWelcomeMessage(){
    alert("Welcome to Angular 21 Full Course");
  }

  onStateChanged(){
    alert("State Changed Successfully");
  }

  changeCourseName(courseName:string)
  {
    this.courseName = courseName;
  }
}
