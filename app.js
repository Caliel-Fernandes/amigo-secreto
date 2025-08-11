let amigos = [];

function adicionarAmigo() {
    let input = document.getElementById('amigo');
    let  nome = input.value.trim();

    if (nome == '') {
        alert('Por favos, insira um nome válido!');
        return;
    }

    if (amigos.includes(nome)) {
        alert('Este nome já foi adicionado!');
        return;
    }

    amigos.push(nome);
    atualizarListaAmigos();
    input.value = '';
    input.focus();
}

function atualizarListaAmigos() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

    amigos.forEach(amigo => {
        let li = document.createElement('li');
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

function sortearAmigo() {
    if (amigos.length == 0) {
        alert('Adicione pelo menos um amigo para sortear!');
        return;
    }

    let sorteado = amigos[Math.floor(Math.random() * amigos.length)];
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `O amigo secreto sorteado é: ${sorteado}`;
}
