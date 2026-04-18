export function decrypt(){

    let text = prompt("Please enter a text.")
    let key = prompt("Please enter a key.")
    let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let text3 = ""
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
        
            if(result-key >= 0){

                text3 += alphabet[ (result - key) ];

            }else if(result-key < 0){
                text3 += alphabet[alphabet.length+(result-key)]
            }
            
    }
    alert(text3)
}