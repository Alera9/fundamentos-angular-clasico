import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'my-platzi-project-NG-16';
  btnDisabled = true;
  valueBar = 0;
  maxValueBar = 100;
  image;
  person = {
    name: "Alera",
    age: 18,
  }
  
  constructor(){
    this.image = 'https://images.unsplash.com/photo-1775668133193-cd769360ddf6?q=80&w=689&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
  }

  switchImage(){
    this.image =`https://empresas.blogthinkbig.com/wp-content/uploads/2019/11/Imagen3-245003649.jpg?fit=960%2C720`
  }

  toggleButton(){
    this.btnDisabled = !this.btnDisabled;
  }

  addValueToBar(){
    this.valueBar = 5+this.valueBar;
  }
}
