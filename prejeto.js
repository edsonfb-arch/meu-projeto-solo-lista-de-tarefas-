function adicionar(){
let campo = document.getElementById('tarefa');
let msg = document.getElementById("msg");

let texto = campo.value;

if(texto.trim() ==='') {
    return;
} else{
    console.log("tarefa adicionada");
    msg.innerText = 'tarefa adicionada';
     setTimeout(() => msg.innerText = '',500);
}

tarefa.push(texto);
salvar();


let nova = document.createElement('p');

nova.innerText = texto;

 document.getElementById("lista").appendChild(nova);
 campo.value="";

    let botao = document.createElement('button');
    botao.innerText ='excluir';
    nova.appendChild(botao);

    botao.addEventListener('click', function() {
        nova.remove();
        tarefa.splice(tarefa.indecOf(texto),1 );
    salvar();
      
    })

}

let tarefa = JSON.parse(localStorage.getItem ("tarefa")) || [];

function salvar() {
    localStorage.setItem('tarefa', JSON.stringify(tarefa));
}
