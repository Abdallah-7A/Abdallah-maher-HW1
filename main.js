//Q1
let x= "123"
y=Number(x);
console.log(y+7);
//Q2
let input = 0;
if(input==false){
    console.log("invalid number")
}else{
    console.log("valid number")
}
//Q3
for(let i =0;i<10;i++){
    if(i%2==0){
        continue;
    }else{
        console.log(i);
    }
}
//Q4
let arr = [1,2,3,4,5];
arr2=arr.filter((ele)=>{
    return ele%2==0
})
console.log(arr2);
//Q5
let arr3=[1,2,3];
let arr4=[4,5,6];
let arr5=[...arr3,...arr4];
console.log(arr5);
//Q6
let CASE = 2;
switch(CASE){
    case 1:
        console.log("sunday");
        break;
    case 2:
        console.log("monday");
        break;
    case 3:
        console.log("tuesday")
    case 4:
        console.log("wednesday");
        break;
    case 5:
        console.log("thursday");
        break;
    case 6:
        console.log("friday");
        break;
    case 7:
        console.log("saturday");
        break;
    default:console.log("invalid day");
}
//Q7
let arr6 =["a","ab","abc"];
arr7 =arr6.map((ele)=>{
    return ele.length;
})
console.log(arr7)
//Q8
let divisible = function (num1){
    if(num1%3==0 && num1%5==0){
        console.log("Divisible by both");
    }else if(num1%3==0 && num1%5!=0){
        console.log("Divisible by three only")
    }else if(num1%3!=0 && num1%5==0){
        console.log("Divisible by five only")
    }else{
        console.log("Not-Divisible by any one")
    }
}
divisible(15);
//Q9
let seq = (num1)=>{console.log(num1*num1)};
seq(5);
//Q10
const person = {name:"john",age:26};
let disFun = function(obj){
    console.log(`${obj.name} is ${obj.age} years old`)
}
disFun(person)
//Q11
let sum = 0
let multii = function (...num){
    for(let i = 0 ;i<num.length;i++){
        sum+=num[i]
    }
    return console.log(sum);
}
multii(1,2,3,4,5);
//Q13

let arr8 = [1,2,6,1,5,7,3];
let bigNum = function(array){
    let ex = 0;
    for(let i = 0 ; i<array.length;i++){
        ex>array[i]? ex : ex=array[i]
    }
    return console.log(ex);
}
bigNum(arr8)
//Q14
const example = {
    name:"john",
    age:26
}
let keysFun = function(obj){
    let arr9 = Object.keys(obj);
    console.log(arr9);
}
keysFun(example);
//Q15
let splitFun = function(arr){
    return console.log(arr.split(" "))
}
splitFun("The quick brown fox");
//part 2 Q2
/*
hoisting: ان التعريف للمتغير او الداله يطلع ل اول السكوب بتاعه 
var-بيتعملها هوستنج و بيتحطلها قيمه ابتدائيه undefind
let/const- بيتعملهم هوستنج بس بيتعملهمش قيمه ابتدائيه 

TDZ:ان لما اجرب استخدم متغير قبل ما اعمله قيمه ابتدائيه 
var-بيعمل قيمه undefined
let/const-بيعمل error
*/ 
//Q3
/*
== مقارنه بالقيمه فقط من غير الداتا تايب
===مقارنه بالقيمه و الداتا تايب
*/
//Q5
/*
conversion:ان الفاريبل يتغير من نوع ل نوع يدوي مش تلقائي 
like => let x = 5; let y = Number(x); 
coercion:ان الفاريبل يتغير من نوع ل نوع تلقائي 
like =>   let x = 23; let y =  "6"; let z = x+y; => output is : 236 as string 

*/
// bonus 
let createCounter = function(init) {
    let c = init
    let x =[++init,c,--c]
    return console.log(x);
};
createCounter(5);