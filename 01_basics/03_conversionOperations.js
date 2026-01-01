let score="33abc"

console.log(typeof score);
console.log(typeof(score));

let valueInNumber=Number(score)
console.log(typeof valueInNumber);
console.log(valueInNumber);//NaN NOT A NUMBER 

//"33" => 33
//"33abc" =>NaN 
//True =>1; false =>0

let isloggedIn ="hitesh"

let booleanIsLoggedIn = boolean(isloggedIn)
console.log(booleanIsLoggedIn);
// 1 =>true; 0 => false
// "" => false
// "onebyezero" => true


let someNumber =33

let stringNumber = string(someNumber)
console.log(stringNumber);
console.log(typeof stringNumber);
