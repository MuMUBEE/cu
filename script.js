let tentativas = 0;
let dopamina = 0;
let inicio;
let intervaloNotificacoes;
let dificuldade = 1;

function iniciar() {
    inicio = Date.now();
    localStorage.setItem("Inicio", Inicio);
    localStorage.setItem("Tentativas", 0);
    window.location.href = "game.html";
}

if (window.location.pathname.includes("game.html")) {

    const som = document.getElementById("som");
    const notif = document.getElementById("notificacoes");
    const dopaminaDisplay = document.getElementById("dopamina");
    inicio = localStorage.getItem("Inicio");

    criarBotao();

    function criarBotao() {
        const btn = document.createElement("button");
        btn.innerText = "SAIR";
        btn.classList.add("sairBtn");
        document.body.appendChild(btn);

        posicionarBotao(btn);

        btn.addEventListener("mouseover", () => interagir(btn));
        btn.addEventListener("touchstart", () => interagir(btn));
        btn.addEventListener("click", () => interagir(btn));
    }

    function interagir(btn) {
        tentativas++;
        dificuldade += 0.2;
        dopamina += 5;

        localStorage.setItem("tentativas", tentativas);

        dopaminaDisplay.innerText = "Dopamina: " + dopamina;

        posicionarBotao(btn);
        criarNotificacao();
        degradarInterface();

        if (tentativas % 5 === 0) {
            criarBotao(); // duplica botão
        }
    }

    function posicionarBotao(btn) {
        const x = Math.random() * (window.innerWidth - 150);
        const y = Math.random() * (window.innerHeight - 80);
        btn.style.left = x + "px";
        btn.style.top = y + "px";
    }

    function criarNotificacao() {
        const mensagem = document.createElement("div");
        mensagem.innerText = "Nova notificação!";
        notif.appendChild(mensagem);

        som.currentTime = 0;
        som.play();

        setTimeout(() => {
            mensagem.remove();
        }, 2000);
    }

    function degradarInterface() {
        if (dificuldade > 3) {
            document.body.classList.add("glitch");
        }
        if (dificuldade > 6) {
            document.body.classList.add("degradacao");
        }
    }

    intervaloNotificacoes = setInterval(criarNotificacao, 3000 / dificuldade);

    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape") {
            finalizar();
        }
    });

    function finalizar() {
        clearInterval(intervaloNotificacoes);
        window.location.href = "resultado.html";
    }
}

if (window.location.pathname.includes("resultado.html")) {

    const tent = localStorage.getItem("tentativas");
    const inicioTempo = localStorage.getItem("Inicio");
    const tempo = Math.floor((Date.now() - inicioTempo) / 1000);

    document.getElementById("dados").innerHTML = `
        <p>Tentativas de saída: ${tent}</p>
        <p>Tempo capturado: ${tempo}s</p>
        <h2>O algoritmo venceu.</h2>
    `;
}

function reiniciar() {
    window.location.href = "index.html";
}
