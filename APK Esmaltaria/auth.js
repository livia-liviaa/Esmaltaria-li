let carrinho = [];
let total = 0;

function adicionarAoCarrinho(produto, preco) {
  carrinho.push({ produto, preco });
  total += preco;
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  const contador = document.getElementById("contador");
  const totalSpan = document.getElementById("total");

  lista.innerHTML = "";
  carrinho.forEach(item => {
    let li = document.createElement("li");
    li.textContent = `${item.produto} - R$ ${item.preco.toFixed(2)}`;
    lista.appendChild(li);
  });

  contador.textContent = carrinho.length;
  totalSpan.textContent = total.toFixed(2);
}

document.getElementById("finalizar").addEventListener("click", () => {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio!");
  } else {
    alert("Compra finalizada! Obrigado.");
    carrinho = [];
    total = 0;
    atualizarCarrinho();
  }
});
