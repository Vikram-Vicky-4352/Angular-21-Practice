import { Component } from '@angular/core';

@Component({
  selector: 'app-variables',
  imports: [],
  templateUrl: './variables.html',
  styleUrl: './variables.css',
})
export class Variables {
  courseName: string = "Angular 21";//strongly typed variable
  currentVersion = "21";

  rollNo: number = 42;
  productPrice = 1200.50;

  isActive: boolean = true;
  isPresent = true;

  currentDate: Date = new Date();
  cityList: string[] = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'];

  studentObject = {
    name: 'John Doe',
    age: 20,
    city: 'New York'
  };
  studentList = [
    { name: 'ABC', City: 'Pune' },
    { name: 'MNO', City: 'Mumbai' },
    { name: 'QWE', City: 'Delhi' },
  ]

  constructor() {
    this.courseName = "123";
    this.rollNo = 44;
  }
}
