let hroof = ["e", "a", "i", "o", "u"];
function memestorm(text) {
    let Saved = [];
    let random = Math.floor(Math.random() * hroof.length);
    console.log(random);
    text = text.split("");
    for (let i = 0; i < hroof.length; i++) {
        for (let j = 0; j < text.length; j++) {
            if (text.includes(hroof[i])) {
                Saved.push(hroof[i]);
                if (Saved === hroof[random]) {
                    text[j] = text[j].toUpperCase();
                }
        }
        console.log(text);


    }
}
}

memestorm("Hello World!");