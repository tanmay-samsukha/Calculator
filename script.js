const screen = document.getElementById("screen");
const history = document.getElementById("history");

let expression = "";

function updateScreen() {
    screen.value = expression;}

function tokenize(expr){

    const tokens=[];

    let number="";

    for(let i=0;i<expr.length;i++){

        const ch=expr[i];

        // Number or decimal
        if("0123456789.".includes(ch)){

            number+=ch;

        }

        else{

            if(number!==""){

                tokens.push(parseFloat(number));

                number="";

            }

            // Ignore spaces
            if(ch===" ")
                continue;

            // Operators
            if("+-−×÷*/()^%".includes(ch)){

                tokens.push(ch);

            }

            // Constants
            else if(ch==="π"){

                tokens.push(Math.PI);

            }

            else if(ch==="e"){

                tokens.push(Math.E);

            }

        }

    }

    // Last number
    if(number!==""){

        tokens.push(parseFloat(number));

    }

    return tokens;

    }


// Convert pretty symbols to JS operators
function append(value) {

    switch(value){

        case "×":
            expression += "×";
            break;

        case "÷":
            expression += "÷";
            break;

        case "−":
            expression += "−";
            break;

        case "π":
            expression += "π";
            break;

        default:
            expression += value;
    }

    updateScreen();
}

// Backspace
function backspace(){

    expression = expression.slice(0,-1);

    updateScreen();

}

// AC
function clearAll(){

    expression = "";

    history.textContent = "";

    updateScreen();

}

// Button listeners
document.querySelectorAll(".buttons button").forEach(btn=>{

    const text = btn.textContent;

    if(text==="AC"){

        btn.onclick = clearAll;

    }

    else if(text==="⌫"){

        btn.onclick = backspace;

    }

    else if(text==="="){

        // evaluation comes in Part 2A.2
        btn.onclick=()=>{};

    }

    else{

        btn.onclick=()=>append(text);

    }

});


// Theme Toggle
const toggle=document.getElementById("themeToggle");

toggle.onclick=()=>{

document.body.classList.toggle("light");

toggle.textContent=
document.body.classList.contains("light")
?"🌞":"🌙";

};


// Keyboard Support
document.addEventListener("keydown",(e)=>{

    const k=e.key;

    if("0123456789".includes(k))
        append(k);

    else if(k==="+")
        append("+");

    else if(k==="*")
        append("×");

    else if(k==="/")
        append("÷");

    else if(k==="-")
        append("−");

    else if(k===".")
        append(".");

    else if(k==="(")
        append("(");

    else if(k===")")
        append(")");

    else if(k==="Backspace")
        backspace();

    else if(k==="Delete" || k==="Escape")
        clearAll();

    else if(k==="Enter")
        document.querySelector(".equals").click();

});
console.log(
tokenize("(12+5)×9÷3")
);
