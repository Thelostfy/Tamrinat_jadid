let array = [];
function spellOfChaos(text) {
        
    for (let i = 0; i < text.length; i++) { 
        let x = text.toLowerCase();
        array.unshift(x[i]);
        
    }
    array = array.join('').replace(" ", '_').replace(" ", '_');
    console.log(array);
}
spellOfChaos("JavaScript Is Fun");
