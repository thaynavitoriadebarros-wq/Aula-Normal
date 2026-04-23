function validarAcesso() {
    const user = document.getElementById('user-id').value;
    if (localStorage.getItem('respondido')) {
        alert("Diagnóstico já realizado neste dispositivo.");
        return;
    }
    if (user.trim().length > 3) {
        document.getElementById('login-container').style.display = 'none';
        document.getElementById('diagnostico-container').style.display = 'block';
    } else {
        document.getElementById('login-erro').style.display = 'block';
    }
}

function processarEnvioFormulario() {
    const form = document.getElementById('form-sustentabilidade');
    const dados = new FormData(form);
    let pontos = 0;

    for (let i = 1; i <= 5; i++) {
        pontos += parseInt(dados.get(`p${i}_res`) || 0);
    }

    exibirResultado(pontos);
}

function exibirResultado(pontos) {
    const area = document.getElementById('area-resultado');
    const display = document.getElementById('resultado-final');
    
    document.getElementById('form-sustentabilidade').style.display = 'none';
    area.style.display = 'block';

    let msg = pontos >= 4 ? "Excelente compromisso!" : "Bom, mas pode melhorar.";
    
    display.innerHTML = `
        <h2 style="color: #6a1b9a">Resultado: ${pontos}/5</h2>
        <p>${msg}</p>
        <button onclick="location.reload()" class="btn-quadrado btn-entrar">Sair</button>
    `;
    localStorage.setItem('respondido', 'true');
}