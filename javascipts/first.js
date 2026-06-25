//let age=16;

//console.log(age>18?"abult":"child");
//alert("alert");
//let a=prompt("hey");
//console.log(a);
/*let num=prompt("enter the number");
if(num%5===0){
    console.log(num,"is multiple of 5");
}
else{
    console.log(num,"not multiple off 5");
}
let score=prompt("enter the score of the student");
if(score>=80 && score<=100){
    console.log("A grate");
}
else if(score>=70 && score<=89){
     console.log("B grate");
}
else if(score>=60 && score<=69){
     console.log("C grate");
}
else if(score>=50 && score<=59){
     console.log("D grate");
}
else
    {
    
     console.log("f grate");
}
let str="vilas hegde";
for(let i of str){
    console.log("i=",i); 
}

for(let i=0;i<=100;i++){
    if(i%2!==0){
        console.log("even no",i);
    }
}
let gamenum=25;
let num=prompt("enter the number");
if(gamenum==num){
    console.log("correct guess");
}
else{
    console.log("wrong guess");
}
let str=`  i am the hit man \n${1+2+5}`;  
console.log(str);
let name=prompt("enter the user name");
let username='@'+name+name.length;
console.log(username);
let arry=[85,97,44,37,76,60];

arry.splice(2,1,11,23);
function countowels(str){
    let cnt=0;
    for(const char of str){
        if(char==='a'||char==='b'){
            cnt++;        }
        
    }console.log(cnt);
}
let arry=[81,92,93,74,95];
//arry.map((val)=>{
  //  console.log(val*val)
//});
let arrnew=arry.filter((val)=>{
    return val>90;
})
console.log(arrnew);*/
let num=prompt("enter a number");
let arr=[];
for(let i=1;i<=num;i++){
    arr[i-1]=i;
}
console.log(arr);