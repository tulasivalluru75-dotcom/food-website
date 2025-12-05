let idName=document.getElementById('demo');
console.log(idName);
idName.style.color="pink";

let nullreturn=document.getElementById('test');
console.log(nullreturn);

let a=[];
console.log(a);

let className=document.getElementsByClassName('demo1')
console.log(className);
console.log(Array.isArray(className));
className[1].style.backgroundColor="red";


let Name=document.getElementsByTagName('article');
console.log(Name);
Name[1].style.backgroundColor="Yellow";

let btn1=document.querySelector('button');
let btn=document.querySelector('.btn');
console.log(btn);


let query=document.querySelectorAll('button')
let query1=document.querySelectorAll('.btn');
console.log(query);
console.log(query1 );
