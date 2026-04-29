function divide(a,b){
    if(b<0){
        console.log("not divisible");
        return
    }
    return a/b;
}
function multiply(a,b){
    return a*b;
}
module.exports={divide,multiply};