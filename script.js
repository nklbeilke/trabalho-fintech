let usuarios = [];

function validarNomeLogica(nome) {
    let partes = nome.trim().split(/\s+/);
    return nome.trim() !== "" && partes.length >= 2;
}
function validarEmailLogica(email) {
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}
function validarCPFAlgoritmo(cpf) {
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

    let soma = 0;
    let resto;

    for (let i = 1; i <= 9; i++)
        soma += parseInt(cpf[i - 1]) * (11 - i);

    resto = (soma * 10) % 11;
    if (resto >= 10) resto = 0;
    if (resto !== parseInt(cpf[9])) return false;

    soma = 0;
    for (let i = 1; i <= 10; i++)
        soma += parseInt(cpf[i - 1]) * (12 - i);

    resto = (soma * 10) % 11;
    if (resto >= 10) resto = 0;

    return resto === parseInt(cpf[10]);
}
function validarDataLogica(valor) {
    if (!valor) return false;

    const nasc = new Date(valor);
    const hoje = new Date();

    if (isNaN(nasc.getTime())) return false;

    let idade = hoje.getFullYear() - nasc.getFullYear();

    if (
        hoje.getMonth() < nasc.getMonth() ||
        (hoje.getMonth() === nasc.getMonth() && hoje.getDate() < nasc.getDate())
    ) {
        idade--;
    }

    return idade >= 18;
}
function validarSenhaLogica(senha) {
    if (senha.length < 8) return false;

    const resultado = senha.split("").reduce((acc, char) => {

        if (!isNaN(char) && char !== " ") {
            acc.temNumero = true;
        }

        if (!/[a-zA-Z0-9]/.test(char)) {
            acc.temEspecial = true;
        }

        return acc;
    }, { temNumero: false, temEspecial: false });

    return resultado.temNumero && resultado.temEspecial;
}
document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("cpf").addEventListener("input", function (e) {
        let valor = e.target.value.replace(/\D/g, "");

        if (valor.length > 3)
            valor = valor.slice(0, 3) + "." + valor.slice(3);

        if (valor.length > 7)
            valor = valor.slice(0, 7) + "." + valor.slice(7);

        if (valor.length > 11)
            valor = valor.slice(0, 11) + "-" + valor.slice(11, 13);

        e.target.value = valor.slice(0, 14);
    });
    document.getElementById("nome").addEventListener("blur", validarNome);
    document.getElementById("email").addEventListener("blur", validarEmail);
    document.getElementById("cpf").addEventListener("blur", validarCPF);
    document.getElementById("data").addEventListener("change", validarData);
    document.getElementById("senha").addEventListener("blur", validarSenha);
    document.getElementById("form").addEventListener("submit", function (e) {
        e.preventDefault();

        validarNome();
        validarEmail();
        validarCPF();
        validarData();
        validarSenha();

        let campos = document.querySelectorAll("#form input");
        let formValido = true;

        campos.forEach(campo => {
            if (!campo.classList.contains("valido")) {
                formValido = false;
            }
        });
        if (!formValido) {
            alert("Algum campo está incorreto!");
            return;
        }
        salvarUsuario();
        this.reset();
    });
});
function marcarValido(input) {
    input.classList.remove("invalido");
    input.classList.add("valido");
}
function marcarInvalido(input) {
    input.classList.remove("valido");
    input.classList.add("invalido");
}
function validarNome() {
    let input = document.getElementById("nome");
    validarNomeLogica(input.value)
        ? marcarValido(input)
        : marcarInvalido(input);
}
function validarEmail() {
    let input = document.getElementById("email");
    validarEmailLogica(input.value.trim())
        ? marcarValido(input)
        : marcarInvalido(input);
}
function validarCPF() {
    let input = document.getElementById("cpf");
    let cpf = input.value.replace(/\D/g, '');

    validarCPFAlgoritmo(cpf)
        ? marcarValido(input)
        : marcarInvalido(input);
}
function validarData() {
    let input = document.getElementById("data");

    validarDataLogica(input.value)
        ? marcarValido(input)
        : marcarInvalido(input);
}
function validarSenha() {
    let input = document.getElementById("senha");

    validarSenhaLogica(input.value)
        ? marcarValido(input)
        : marcarInvalido(input);
}
function salvarUsuario() {
    let nome = document.getElementById("nome").value;
    let cpf = document.getElementById("cpf").value;

    usuarios.push({ nome, cpf });

    atualizarLista();
}
function mascararCPF(cpf) {
    let numeros = cpf.replace(/\D/g, "");

    return "***." +
        numeros.substring(3, 6) +
        ".***-" +
        numeros.substring(9, 11);
}
function atualizarLista() {
    let lista = document.getElementById("listaUsuarios");
    lista.innerHTML = "";

    usuarios.forEach(user => {
        let li = document.createElement("li");
        li.textContent = `${user.nome} - ${mascararCPF(user.cpf)}`;
        lista.appendChild(li);
    });
}