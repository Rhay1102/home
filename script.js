const checkboxes = document.querySelectorAll("input[type='checkbox']")
const barra = document.getElementById("barraProgresso")
const texto = document.getElementById("textoProgresso")

function atualizar(){

let total = checkboxes.length
let marcados = 0

checkboxes.forEach((box,i)=>{

let estado = localStorage.getItem("item"+i)

if(estado==="true"){
box.checked=true
}

if(box.checked){
marcados++
}

box.addEventListener("change",()=>{

localStorage.setItem("item"+i,box.checked)

atualizar()

})

})

let porcentagem = Math.round((marcados/total)*100)

barra.style.width = porcentagem+"%"

texto.innerText = porcentagem+"% concluído"

}

atualizar()