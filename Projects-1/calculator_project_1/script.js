let input = document.getElementById("inputBox");
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons); /* yaha pr jo hmara nodelist hai use hm -> Array me convert kr rhe hai , taki hm array ki sari properties ko access kr paye */
arr.forEach(button => {
    button.addEventListener('click', (e) => {/* yaha pr jo -> e -> hai isme click ke bare me information hoti hai  */
        console.log(e);
        if(e.target.innerHTML == '='){
            string = eval(string);/* eval() ek JavaScript function hai jo string ke andar likhe JavaScript code ko execute karta hai. */
            input.value = string;/* Ab answer screen par dikha do. */
        }

        else if(e.target.innerHTML == 'AC'){
            string = "";/* agr AC button dabayega , to pura expression delete ho jayega */
            input.value = string;
        }

        else if(e.target.innerHTML == 'DEL'){
            string = string.substring(0 , string.length-1);
            input.value = string;
        }

        else{
            string += e.target.innerHTML;
            input.value = string;   

        }

    })
})

