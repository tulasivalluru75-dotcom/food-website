function demo(x,callback1,callback2,callback3){
    console.log(callback1(1,4));
    console.log(callback2(4,5));
    console.log(callback3(4,7));
}
demo("result",add,sub,mul)


function sub(a,b){
    return a-b;
}

function add(a,b){
    return a+b;
}

function mul(a,b){
    return a*b;
}