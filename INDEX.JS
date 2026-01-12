// This is my first JavaScript code!

console.log(`Hello`);
console.log(`I like pizza`);

window.alert(`this is an alert`);
window.alert(`I like pizza`);

document.getElementById("myH1").textContent = `hello`
document.getElementById("myP").textContent = `i like pizza!`

//This is a comment

/*this 
is 
a 
comment
*/

let name='Joshua';
console.log(name)

let person = {name: 'john'};

// cannot be a reserved keyword
// should be meaningful
// cannot start with a number (1name)
// cannot contain space or hyphen (-)
//they are case sensitive

  console.log(person);

 //changing name

 //(1) Dot notation
 person.name='jane';

 console.log(person.name);

 //(2)Bracket Notation
 let selection='name';
 person['name']='mary';

  console.log(person.name);

  //Arrays
  let selectedColors=['red' ,'blue'];
  selectedColors[2]='green'
  console.log(selectedColors.length);
 
  //FUNTION
  //perfoming a task
  function greet(name,lastName){
    console.log('hello ' +name);
  }

  greet('joshua','kimaiyo');

  //callculating a value
  function square(number){
   return number*number;
  }

  let number=square(2);
  console.log(number)
  //or
