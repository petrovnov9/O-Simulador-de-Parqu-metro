// Classe principal do Parquímetro
class Parquimetro {
  constructor() {
    this.valoresPermitidos = [
      { valor: 1.0, tempo: 30 },
      { valor: 1.75, tempo: 60 },
      { valor: 3.0, tempo: 120 }
    ];
    this.valorMaximo = 3.0;
  }

  calcularTempo(valorInserido) {
    if (valorInserido < 1.0) {
      return { mensagem: "Valor insuficiente.", tempo: 0, troco: 0 };
    }

    let tempoTotal = 0;
    let valorRestante = valorInserido;

    // Soma o tempo com base nos valores possíveis até atingir o máximo
    for (let i = this.valoresPermitidos.length - 1; i >= 0; i--) {
      const { valor, tempo } = this.valoresPermitidos[i];
      while (valorRestante >= valor && tempoTotal < 120) {
        tempoTotal += tempo;
        valorRestante -= valor;
      }
    }

    if (tempoTotal > 120) tempoTotal = 120; // tempo máximo permitido
    if (valorInserido > this.valorMaximo) valorRestante = valorInserido - this.valorMaximo;

    return {
      mensagem: `Tempo de permanência: ${tempoTotal} minutos.`,
      tempo: tempoTotal,
      troco: valorRestante.toFixed(2)
    };
  }
}

// Classe responsável pela interface
class InterfaceParquimetro {
  constructor() {
    this.parquimetro = new Parquimetro();
    this.inputValor = document.getElementById("valor");
    this.resultado = document.getElementById("resultado");
    this.botao = document.getElementById("btnCalcular");

    this.adicionarEventos();
  }

  adicionarEventos() {
    this.botao.addEventListener("click", () => this.processar());
  }

  processar() {
    const valorInserido = parseFloat(this.inputValor.value);
    if (isNaN(valorInserido)) {
      this.resultado.innerHTML = `<p class="erro">Por favor, insira um valor válido.</p>`;
      return;
    }

    const resultado = this.parquimetro.calcularTempo(valorInserido);

    if (resultado.mensagem === "Valor insuficiente.") {
      this.resultado.innerHTML = `<p class="erro">${resultado.mensagem}</p>`;
    } else {
      this.resultado.innerHTML = `
        <p>${resultado.mensagem}</p>
        <p>Troco: R$ ${resultado.troco}</p>
      `;
    }
  }
}

// Inicializa a aplicação
document.addEventListener("DOMContentLoaded", () => new InterfaceParquimetro());