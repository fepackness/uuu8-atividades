let estoque = ["pao", "leite", "cafe", "acucar"];

if (estoque.includes("cafe")) {
  
    let posicao = estoque.indexOf("cafe");
  estoque.splice(posicao, 1);
}
if (!estoque.includes("manteiga")) {
  estoque.push("manteiga");
}estoque.sort();
console.log(estoque);