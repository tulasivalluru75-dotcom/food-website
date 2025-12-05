//primitive datatype
let a=10;
let b=20;
console.log(a);
console.log(b);
a=b;
console.log(a);
console.log(b);


a=333;
console.log(a);
console.log(b);

//non primitive
let obj={
    id:1
}
let obj1={
    id:2
}

console.log(obj);
console.log(obj1);
obj=obj1;
console.log(obj);
console.log(obj1);
obj.id=222;
console.log(obj);
console.log(obj1);


//number data type
let num1=10;
console.log(num1,typeof num1);

let num2=20.3;
console.log(num1,typeof num2);

let num3=40/2;
console.log(num3,typeof num3);

let isValid=Number(true);
console.log(isValid,typeof isValid);
