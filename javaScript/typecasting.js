//implicite typecasting
console.log(1/0); //infinite
console.log(10/'10c');//nan
console.log(10*"10a");//NaN
console.log(10-"10a");//20
console.log(10+10);//0
console.log(10-10);//0
console.log(10*10);//100
console.log(10/10);//1
console.log(null+0);//0
console.log(true+10);//1
console.log(undefined);//undefined
console.log(10+10/10+20*1);//31

//explicite typecasting
console.log(name=Number("priya"));//nan
console.log(name,typeof name);//nan
console.log(NaN,Number);//nan
console.log(Number(10));//10
console.log(Number(true));//1
console.log(Number(false));//0
console.log(isNaN(Number('10a')));//100
console.log(Number(undefined));//nan
console.log(Number(10n));10

//String
console.log(String(100));//100
console.log(String(true));//true
console.log(String(false));//false
console.log(String(100n));//100
console.log(String(null));//null
console.log(String(undefined));//un


//Boolean
console.log(Boolean(-100));//true
console.log(Boolean("naveen"));//true
console.log(Boolean(null));//false
console.log(Boolean(100n));//true
console.log(Boolean(undefined));//false
console.log(Boolean(true));//true
console.log(Boolean(false));//false

//BigInt
console.log(BigInt(100));//100n
console.log(BigInt(true));//1n
console.log(BigInt(false));//0n
console.log(isNaN(Number("10")));//false
console.log(Number(Boolean(BigInt(10))));//1
console.log(String(Number(Boolean("hi"))));//1
console.log(BigInt(Boolean(Number(String(10)))));//1n
console.log(BigInt(10===10n+BigInt(0)));0n

