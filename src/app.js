import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function () {
  //write your code here
  let who = ['El gato', 'El papa', 'Dua Lipa', 'Un alien'];
  let action = ['comió', 'orinó', 'aplastó', 'rompió'];
  let what = ['mi tarea', 'mi telefono', 'el carro'];
  let when = ['antes de la clase', 'cuando estaba duermiendo', 'mientras estaba en el gym', 'durante mi lunch', 'mientras rezaba'];

  let num4 = Math.floor(Math.random()*4);
  let num3 = Math.floor(Math.random()*3);
  let num5 = Math.floor(Math.random()*5);

  let Excusa = `${who[num4]} ${action[num4]} ${what[num3]} ${when[num5]}`;

  console.log("Hello Rigo from the console!");

  document.getElementById("excusa").innerHTML = Excusa ;

};

