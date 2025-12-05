// DOM PROPERTIES

// let div=document.querySelector('div');
// console.log(div);
// div.innerHTML='<h1>JAVASCRIPT</h1>';
// div.innerText='<h1>WEB</h1>';
// div.textContent='<h1>Good Afternoon</h1>'

// div.id='demo';
// div.className='hello';

// let art=document.createElement('article');
// let section=document.createElement('section');
// art.innerHTML="article";
// section.innerHTML="section";
// console.log(art);
// console.log(section);
// art.append(section)
// document.body.append(art);

// let aside=document.createElement('aside');
// aside.innerText='hey'
// document.body.appendChild(aside)



// DOM EVENTS
// let btn=document.querySelector('button');
// btn.click=()=>{
//     alert('user clicked the button')
// }

// function click1(){
//     document.body.style.backgroundColor="red"
// }

// let btn1=document.querySelectorAll('button')
// console.log(btn1);
// btn1[2].addEventListener('click',()=>{
//     document.body.style.backgroundColor="pink"
// })

//FORM
let btn2=document.querySelectorAll('button')
btn1[3].addEventlistener('click',()=>{
    let user=document.getElementById('un').value;
      let pass=document.getElementById('pass').value;
      let div=document.querySelector('div');
      div.innerHTML=`The user is ${user}<br> and password is ${pass}`
})