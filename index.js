//let name="henok Sebratu";
//console.log(name);
//window.alert("hello")
//let age;
//age=window.prompt("Please enter your age");
//ge=Number(age);
//age+=1;
//console.log(age)

//let myUpdate=document.getElementById("mybtn").onclick=function(){
//    myUpdate=document.getElementById("input").value;
//    document.getElementById("mh1").textContent=myUpdate;
//let pi=3.14;
//let raduis=window.prompt("enter your radius");
//raduis=Number(raduis);
//let circumfurence=pi*2*raduis;
//document.getElementById("mh1").textContent=circumfurence;
//console.log(circumfurence)

/*const increase=document.getElementById("increasebtn");
const decrease=document.getElementById("decreasebtn");
const reset=document.getElementById("resetbtn");
const number=document.getElementById("myNumber");
let count=0;


increase.onclick=function(){
    count++;
    number.textContent=count;
}
decrease.onclick=function(){
    count--;
    number.textContent=count;
}
reset.onclick=function(){
    count=0;
    number.textContent=count;
}*/

/*const num=document.getElementById("myNumber");
const generate =document.getElementById("generatebtn");
let maxs=50;
let mins=20;
generate.onclick=function(){
    num.textContent=Math.floor(Math.random()*(maxs-mins))+mins;
}*/
/*const display=document.getElementById("display")
const button=document.getElementById("submitBTN");
const inputs=document.getElementById("inputs");
let age;
button.onclick=function(){
    age=inputs.value;
    age=Number(age);
    if(age>100){
        display.textContent="you are too old";

    }
    else if(age>18){
        display.textContent="you are enough old";
    }
    else{
        display.textContent="you are teen";
    }
}*/
/*
let purchaseAmount=100;
let discount=purchaseAmount>=100? 10:0;
console.log(`your final cost is ${purchaseAmount-purchaseAmount*discount/100}`);*/
/*
let email= "henok@gmail.com";
let userename=email.slice(0,email.indexOf("@"));
let extention =email.slice(email.indexOf("@")+1)
console.log(userename);
console.log(extention);*/
/*
let username;
let password;
let loggedIN=false;
 
while(!loggedIN){
    username=window.prompt("Enter your username");
    password=window.prompt("Enter your password");
    if(password==="name"&&username==="henok"){
        loggedIN=true;
        console.log("you are done!");
    }
    else{
        window.prompt("Invalid credential please try again")
        
    }
}*/
/*
let mins=1;
let maxs=100;

let answer=Math.floor(Math.random()*maxs+1);
let guess;
let attempts=0;
let running=true;

while(running){
    guess=window.prompt(`Guess the number between ${mins} to ${maxs}`);

    if(isNaN(guess)){
        window.alert("please enter the valid number");
    }
    else if(guess>maxs||guess<0){
        window.alert("Please enter the number in the range");
    }
    else{
        attempts++;
        if(guess>answer){
            window.alert("below the number you enter now")
        }
        else if(guess<answer){
            window.alert("above the number you enter right now")
        }
        else{
             window.alert(`you got the answer its ${answer} it tooks you ${attempts} attempts`);
             running=false;
        }
    }
}*/
/*
const Tofar=document.getElementById("choose2");
const Tocel=document.getElementById("choose1");
const inputs=document.getElementById("myinput");
const button=document.getElementById("btn");
const display=document.getElementById("display");
let temp;

function convert(){
    if(Tocel.checked){
        temp=inputs.value;
        temp=Number(temp);
        display.textContent=5/9*(temp-32);
    }
    else if(Tofar.checked){
        temp=inputs.value;
        temp=Number(temp);
        display.textContent=9/5*temp+32;
    }
    else{
        display.textContent="please select one "
    }
}*/

/*function occur(){
    const inputs=document.getElementById("myInput").value;
    const Images=document.getElementById("display_img");
    const numbers=document.getElementById("display_num");
    let image=[];
    let values=[];

    for(let i=0;i<inputs;i++){
        const value=Math.floor(Math.random()*6)+1;
        values.push(value);
        image.push(`<img src="dice/${value}.jpg">`)
    }
    numbers.textContent=`dice:${values.join(', ')}`;
    Images.innerHTML=image.join('');
}*/

/*
function diceRoller(){
    const inputDice=document.getElementById("dice_inputs").value;
    const Number=document.getElementById("display_num");
    const Image=document.getElementById("display_img");

    const images=[];
    const numbers=[];
    for(let i=0;i<inputDice;i++){
        const value=Math.floor(Math.random()*6)+1;
        numbers.push(value);
        images.push(`<img src="dice/${value}.jpg">`)
    }
    Number.textContent=`dice:${numbers.join(', ')}`
    Image.innerHTML=images.join(" ");
}

*/

/*


function passwordGenrator(passwordLength,includeSymbol,includeUppercase,includeLowercase,includeNumber){
    const symbols="!@#$%^&*(_+)";
    const numbers="1234567890";
    const uppercase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase="abcdefghijklmnopqrstuvwxyz";

    let allowedChars="";
    let password="";

    allowedChars += includeSymbol?symbols:" ";
    allowedChars += includeLowercase?lowercase:" ";
    allowedChars += includeUppercase?uppercase:" ";
    allowedChars += includeNumber?numbers:" ";
    
    if(passwordLength<=0){
        return `(your password length is must be atleast 1)`;
    }
    if(allowedChars.length===0){
        return`(atleast one chars is must be allowed)`;
    }

    for(let i=0;i<passwordLength;i++){
        const randomIndex=Math.floor(Math.random()*allowedChars.length);
        password += allowedChars[randomIndex];
    }
    return password;
}


const passwordLength=10;
const includeSymbol=true;
const includeUppercase=true;
const includeLowercase=true;
const includeNumber=true;
let passowrd =passwordGenrator(passwordLength,includeSymbol,includeUppercase,includeLowercase,includeNumber);
console.log(passowrd);*/

const inputs=document.getElementById("input");
const list=document.getElementById("lists");

function addTask(){
    if(inputs.value===""){
       alert("please enter something")
    }

    else{
        let li=document.createElement("li");
        li.innerHTML=inputs.value;
        list.appendChild(li);
        let span=document.createElement("span");
        span.innerHTML="\u00d7";
        li.appendChild(span);
    }
    inputs.value="";
}
list.addEventListener("click",function(e){
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("checked");
    }
    else if(e.target.tagName==="SPAN"){
        e.target.parentElement.remove();
    }
},false)