// Pegar referências dos elementos
const btnExecutar = document.getElementById('btnExecutar');
const inputTitulo = document.getElementById('titulo');
const inputNota = document.getElementById('nota');
const inputAno = document.getElementById('ano');
const inputGenero = document.getElementById('genero');
const divResultado = document.getElementById('resultado');

// Adicionar evento ao botão
btnExecutar.addEventListener('click', executar);

function executar() {
  // Pegar valores dos inputs
  const titulo = inputTitulo.value;
  const nota = parseFloat(inputNota.value);
  const ano = parseInt(inputAno.value);
  const genero = inputGenero.value;
  
  // Validar
  if (!titulo || !nota || !ano || !genero) {
    alert('Preencha todos os campos!');
    return;
  }
  
  // Criar variáveis (como no bootcamp)
  const meuFilme = {
    titulo: titulo,
    nota: nota,
    ano: ano,
    genero: genero
  };
  
  // Validar nota
  const notaValida = nota >= 0 && nota <= 10;
  
  // Classificar filme
  let classificacao;
  if (nota >= 8) {
    classificacao = '⭐ Excelente';
  } else if (nota >= 6) {
    classificacao = '👍 Bom';
  } else {
    classificacao = '😐 Regular';
  }
  
  // Mostrar resultado
  divResultado.innerHTML = `
    <div class="resultado">
      <strong>✅ Filme criado:</strong><br>
      Título: ${meuFilme.titulo}<br>
      Nota: ${meuFilme.nota}/10 ${notaValida ? '✅' : '❌'}<br>
      Ano: ${meuFilme.ano}<br>
      Gênero: ${meuFilme.genero}<br>
      <br>
      <strong>Classificação:</strong> ${classificacao}
    </div>
  `;
  
  // Log no console
  console.log('Filme criado:', meuFilme);
}