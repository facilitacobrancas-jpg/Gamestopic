const botoesFiltro = document.querySelectorAll(".filtro");
const cardsJogos = document.querySelectorAll(".card-jogo");

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    const filtro = botao.dataset.filtro;

    botoesFiltro.forEach((item) => item.classList.remove("ativo"));
    botao.classList.add("ativo");

    cardsJogos.forEach((card) => {
      const categorias = card.dataset.categorias.split(" ");
      const deveAparecer = filtro === "todos" || categorias.includes(filtro);

      card.classList.toggle("oculto", !deveAparecer);
    });
  });
});
