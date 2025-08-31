let level = 0;
let userinp = [];
let serverinp = [];
let color = ["red", "green", "blue", "yellow"];

const startbtn = document.querySelector('button')
const header = document.querySelector('h3')
let allbox = document.querySelectorAll('.box')
let body = document.querySelector('body')


//use
//server flash
function serverflash(btn){
    btn.classList.add("serverflash")
    setTimeout(() => {
        btn.classList.remove("serverflash")
    }, 300);
}

//user flash
function userflash(btn){
    btn.classList.add("userflash")
    setTimeout(() => {
        btn.classList.remove("userflash")
    }, 300);
}

//step - 1
//start of game
startbtn.addEventListener("click",() => {
    startbtn.style.display = "none";
    levelup()
})

//step - 2
//levelup
function levelup(){
    userinp = []
    level++;
    header.innerText = `Level ${level}`
    let randomidx = Math.floor(Math.random()*4)
    let randomcolor = color[randomidx]
    let serverbtn = document.querySelector(`#${randomcolor}`)
    serverflash(serverbtn);
    serverinp.push(randomcolor)    
}

//step - 3
//user input
for (let i = 0; i < allbox.length; i++) {
    allbox[i].addEventListener('click',boxpress)
}

//box press function
function boxpress(){
    userflash(this)

    userinp.push(this.id)
    let idx = userinp.length - 1
    checkans(idx)
}

//step - 4
function checkans(idx){
    if(userinp[idx] === serverinp[idx]){
        if(userinp.length == serverinp.length){
            setTimeout(levelup, 500);
        }
    }else{
        body.style.backgroundColor = "red";
        setTimeout(() => {
            body.style.backgroundColor = "white";
        }, 80);
        reset()
    }
}

//step - 4
function reset(){
    header.innerText = `Your previous score is ${level}\nClick start button to start`
    level = 0
    startbtn.style.display = ""
    userinp = []
    serverinp = []
}