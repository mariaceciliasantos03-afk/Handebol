function lerMais(tipo) {

    if (tipo === "competicoes") {
        alert(
            "O handebol possui diversas competições importantes. " +
            "Entre elas estão campeonatos nacionais, continentais " +
            "e mundiais."
        );
    }

    if (tipo === "jogadores") {
        alert(
            "Os jogadores de handebol possuem diferentes funções, " +
            "como goleiro, ponta, armador, central e pivô."
        );
    }

    if (tipo === "curiosidades") {
        alert(
            "Curiosidade: uma equipe de handebol normalmente possui " +
            "sete jogadores em quadra, incluindo o goleiro."
        );
    }
}

function enviarMensagem(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;

    document.getElementById("resultado").textContent =
        "Obrigado pela mensagem, " + nome + "! 🤾";

    document.querySelector("form").reset();
}
