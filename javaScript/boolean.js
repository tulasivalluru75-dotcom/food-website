console.log(true);
console.log(false);
console.log(Boolean(null) == 0);

//false values
console.log(`0 is a ${Boolean(0)}`);
console.log(`null is a ${Boolean(null)}`);
console.log(`undefined is a ${Boolean(undefined)}`);
console.log(`NAN is a ${Boolean(NAN)}`);
console.log(`empty is a ${Boolean('')}`);


//logical AND or NOT
console.log(true && true);
console.log(true && false); 
console.log(false && true); 
console.log(false && false);

//OR
console.log(true || true);
console.log(true || false);
console.log(false || true);
console.log(false || false);


//==checks value and ===checks values and datatype
console.log(3 == 3);
console.log(3 == '3');
console.log(false == "false");
console.log(false == 0);
console.log(false === 0);
