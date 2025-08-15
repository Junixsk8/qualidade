// Efeito de digitação (estilo carta)
function escreverTexto(id, texto, velocidade = 50, callback) {
    let i = 0;
    const elemento = document.getElementById(id);
    elemento.textContent = "";
    function digitar() {
        if (i < texto.length) {
            elemento.textContent += texto.charAt(i);
            i++;
            setTimeout(digitar, velocidade);
        } else if (callback) {
            callback();
        }
    }
    digitar();
}

// Efeito de corações
function criarCoracoes() {
    setInterval(() => {
        const coracao = document.createElement("div");
        coracao.classList.add("coracao");
        coracao.textContent = "❤";
        coracao.style.left = Math.random() * 100 + "vw";
        coracao.style.fontSize = Math.random() * 20 + 10 + "px";
        coracao.style.animationDuration = (Math.random() * 3 + 3) + "s";
        document.body.appendChild(coracao);

        setTimeout(() => {
            coracao.remove();
        }, 6000);
    }, 300);
}

// Inicia corações
criarCoracoes();