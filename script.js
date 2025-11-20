


const btn = document.querySelector("#card>button")
const statusCheck = document.querySelector("#status")
let flag = 0
btn.addEventListener("click",(e)=>{
  
  if(flag ===0){
    statusCheck.textContent = "Friends" 
    statusCheck.style.color = "green"
    btn.textContent = "Remove Friend"
    flag = 1
  }
  else{
    statusCheck.textContent = "Stranger" 
    statusCheck.style.color = "red"
    btn.textContent = "Add Friend"
    flag = 0
  }

})