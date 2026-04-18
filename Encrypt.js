export function encrypt(){

    let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let text2 = ""
    let text = prompt("Please enter a text.")
    let key = Number(prompt("Please enter a key."))
    let i = 0;
    let j = 0;

    for(i = 0;i < text.length;i++){
        let char = text[i].toUpperCase()
        let result = 0;
        

        for(j = 0;j < alphabet.length;j++){
            if(char===String(alphabet[j])){
                result = j;
            }
        }
        

            text2 += alphabet[ (result + key) % (alphabet.length) ];
    }
    alert(text2)
}