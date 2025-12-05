let mathobject=Math;
console.log(mathobject,typeof mathobject);

console.log(mathobject.max(100,20));
console.log(mathobject.max(100,20));
console.log(mathobject.PI);
console.log(mathobject.abs(-10.9));
console.log(mathobject.pow(3,2));
console.log(mathobject.floor(90.1));
console.log(mathobject.ceil(88.7));
console.log(mathobject.random());
console.log(mathobject.round(20.2));
console.log(mathobject.sqrt(282));
console.log(mathobject.cbrt(22));

let otp=Math.round(10000+Math.random()*1000).toString(20);
console.log(`the otp is ${otp}`);


// The mathobject will provide mathematical operation to the end user


//date object
let date=new Date();
console.log(date, typeof date);
console.log(date.getFullYear());
console.log(date.getDate());
console.log(date.getDay());
console.log(date.getMonth());
console.log(date.getHours());
console.log(date.getMinutes());
console.log(date.getSeconds());

//set date
let setDate=new Date(2025,11,4,5,34,45);
console.log(setDate);


//time object
setTimeout(()=>{
    console.log(`i will execute after 3seconds`);
    console.log("hi"); 
},4000)

setInterval(()=>{
    console.log(`i will exceute after 2 sec`);
    console.log("hello");
    
},2000);

let count=0;
let timeout=setInterval(()=>{
    console.log("hey");
    console.log("hello");
    
    count++
    if(count>=3)
    {
        clearInterval(timeout)
    }
},3000)