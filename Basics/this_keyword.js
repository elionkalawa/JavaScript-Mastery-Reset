// //Implicit binding
// const producer ={
//     name:"MetroBoomin",
//     sayMyName: function (){
//         console.log(`My name is ${this.name}`);
//     }
// }

// producer.sayMyName()

//Explicit binding
const producer ={
    name:"MetroBoomin"
}
function sayMyName(){
    console.log(`My name is ${this.name}`);
}

sayMyName.call(producer)
