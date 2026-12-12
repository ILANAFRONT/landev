// Seleciona o botão do menu
const botaoMenu = document.querySelector(".menu-toggle");

// Seleciona o menu de navegação
const menu = document.querySelector("#menu");

// Quando clicar no botão
botaoMenu.addEventListener("click", function () {
  // Abre ou fecha o menu
  menu.classList.toggle("ativo");

  // Verifica se o menu está aberto
  const menuAberto = menu.classList.contains("ativo");

  // Atualiza o estado do botão
  botaoMenu.setAttribute("aria-expanded", menuAberto);

  // Altera o símbolo do botão
  botaoMenu.textContent = menuAberto ? "✕" : "☰";

  // Atualiza a descrição acessível
  botaoMenu.setAttribute(
    "aria-label",
    menuAberto ? "Fechar menu" : "Abrir menu",
  );
});

// Seleciona todos os links que estão dentro do menu
const linksMenu = menu.querySelectorAll("a");

// Percorre cada link
linksMenu.forEach(function (link) {
  // Quando clicar em um link
  link.addEventListener("click", function () {
    // Fecha o menu
    menu.classList.remove("ativo");

    // Volta o botão para o símbolo inicial
    botaoMenu.textContent = "☰";

    // Informa que o menu está fechado
    botaoMenu.setAttribute("aria-expanded", "false");

    // Atualiza a descrição do botão
    botaoMenu.setAttribute("aria-label", "Abrir menu");
  });
});
