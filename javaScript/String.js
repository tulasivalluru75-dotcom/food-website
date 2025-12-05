

let String1 = "Raju";
let String2 = "100";
let String3 = "mysore";

// Correct console.log using template string
console.log(`${String1} Buy's ${String2} Homes in ${String3}`);

// string methods
let string1 = "hello";
console.log(String1.length);

// lastIndexOf
console.log(String1.lastIndexOf('R'));

// reverse the string
console.log(String1.split('').reverse().join(''));

// concat
console.log(String1.concat(String1));

// replace
console.log(String1.replace('R', 'e'));

// replaceAll
console.log(String3.replaceAll('m', 'n'));

// upper & lower case
console.log(String1.toUpperCase());
console.log(String1.toLowerCase());

// includes
console.log(String1.includes('a'));

let emptystr='    computer';
console.log(emptystr);
console.log(emptystr.trim());
console.log(emptystr.slice(1));

let name=prompt('Enter your Name').trim().toLowerCase();
console.log(name);

let reversestr=name.split('').reverse().join('');
console.log(reversestr);

let extract=name.split(0,4)
console.log(extract);




