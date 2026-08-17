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