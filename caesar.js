import {encrypt} from './Encrypt.js';
import {decrypt} from './Decrypt.js';

alert("Welcome to Caesar Cipher Encryption Tool !")

let value = prompt("1)Encrypt \n2)Decypt ")
let i = 0;

if(value==1){

   encrypt();
   

}else if(value==2){

    decrypt();

}else{
    alert("Please enter a valid value.")
}
