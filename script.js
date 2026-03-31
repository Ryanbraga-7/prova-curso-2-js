const botao = document.getElementById("btnBuscar");
const resultado = document.getElementById("resultado");
const erroMsg = document.getElementById("mensagemErro");

botao.addEventListener("click", buscarUsuarios);

async function buscarUsuarios() {
  resultado.innerHTML = "";
  erroMsg.textContent = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    
    if (!response.ok) {
      throw new Error("Erro na requisição");
    }

    
    const dados = await response.json();

    dados.forEach(usuario => {
      const div = document.createElement("div");
      div.classList.add("card");

      const nome = document.createElement("h3");
      nome.textContent = usuario.name;

      const email = document.createElement("p");
      email.textContent = usuario.email;

      div.appendChild(nome);
      div.appendChild(email);

      resultado.appendChild(div);
    });

  } catch (erro) {
    erroMsg.textContent = "Erro ao buscar os dados. Tente novamente mais tarde.";
    console.error(erro);
  }
}