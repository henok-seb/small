function passwordGenerator(passwordLength,includeSymbol,includeNumber,includeUppercase,includeLowercase){
    const symbol="!@#$%^&*()_-";
    const number="1234567890";
    const uppercase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase="abcdefghijklmnopqrstuvwxyz"
    let password="";
    let allowedchr="";

    allowedchr+=includeSymbol?symbol:"";
    allowedchr+=includeNumber?number:"";
    allowedchr+=includeUppercase?uppercase:"";
    allowedchr+=includeLowercase?lowercase:"";

    if(passwordLength<=0){
        return `your password length can't be 0 or less`
    }
    if(allowedchr.length===0){
        return `you must allowed some chars`;
    }
    for(let i=0;i<passwordLength;i++){
        const Randomindex=Math.floor(Math.random()*allowedchr.length)+1;
        password+=allowedchr[Randomindex];
    }
    return password;
}









const passwordLength=10;
const includeSymbol=true;
const includeNumber=true;
const includeUppercase=true;
const includeLowercase=true;
let password=passwordGenerator(passwordLength,includeSymbol,includeNumber,includeUppercase,includeLowercase);
console.log(password);