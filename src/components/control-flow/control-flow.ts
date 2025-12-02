import { Component, signal, Signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-control-flow',
  imports: [FormsModule],
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.css',
})
export class ControlFlow {
  hasOfferCode: boolean = false;
  studentTotalMarks: number = 0;
  isSuccessDivVisible:WritableSignal<boolean> = signal(false);

  offerList: string[] = [
    '10% OFF on Electronics',
    '20% OFF on Clothing',
    '15% OFF on Groceries',
    '5% OFF on Books',
  ];

  employeeList = [{name:'AAA',city:'Mumbai',isActive: true},
    {name:'BBB',city:'Pune',isActive: false},
    {name:'CCC',city:'Hyderabad',isActive: true},
    {name:'DDD',city:'Chennai',isActive: false}
  ];

  productCategoryList: string[] = [
    'Electronics',
    'Clothing',
    'Groceries',
    'Books',
  ];

  toggleDiv(){
    if(this.isSuccessDivVisible()){
      this.isSuccessDivVisible.set(false);
    } else {
      this.isSuccessDivVisible.set(true); 
    }
  }
}
