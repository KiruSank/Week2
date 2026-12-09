//any->it accepts any datatype

let userDetails:any="kriths.sk@gmail.com"
userDetails=6566
userDetails=true
console.log(userDetails);

//unknown->

let user1:unknown="Kiru"
user1=123
user1=true
user1="hello"
user1=1000

//if(typeof user1==="string"){
//console.log(user1.toUpperCase());

if(typeof user1==="number") {
console.log(user1+10);


}


