function adicionar(){
let campo = document.getElementById('tarefa');

let texto = campo.value;

let nova = document.createElement('p');

nova.innerText = texto;
 document.getElementById("lista").appendChild(nova);
 campo.value="";

    let botao = document.createElement('button');
    botao.innerText ='excluir';
    nova.appendChild(botao);

    botao.addEventListener('click', function() {
        nova.remove();


    })

}
