const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Classe Bola
class Bola {
  constructor(x, y, raio, vx, vy, cor) {
    this.x = x;
    this.y = y;
    this.raio = raio;
    this.vx = vx;
    this.vy = vy;
    this.cor = cor;
  }

  desenhar() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.raio, 0, Math.PI * 2);
    ctx.fillStyle = this.cor;
    ctx.fill();
  }

  mover() {
    this.x += this.vx;
    this.y += this.vy;

    // colisão com as paredes
    if (this.x - this.raio <= 0 || this.x + this.raio >= canvas.width) {
      this.vx *= -1;
    }
    if (this.y - this.raio <= 0 || this.y + this.raio >= canvas.height) {
      this.vy *= -1;
    }
  }
}

// distância entre duas bolas
function distancia(b1, b2) {
  const dx = b1.x - b2.x;
  const dy = b1.y - b2.y;
  return Math.sqrt(dx * dx + dy * dy);
}

// colisão entre bolas
function colisaoBolas(b1, b2) {
  const dist = distancia(b1, b2);

  if (dist <= b1.raio + b2.raio) {
    // troca simples de velocidades
    [b1.vx, b2.vx] = [b2.vx, b1.vx];
    [b1.vy, b2.vy] = [b2.vy, b1.vy];

    // diminui o tamanho
    if (b1.raio > 5) b1.raio -= 1;
    if (b2.raio > 5) b2.raio -= 1;
  }
}

// cria as bolas
const bola1 = new Bola(150, 200, 30, 3, 2, "deepskyblue");
const bola2 = new Bola(450, 200, 30, -2, -3, "tomato");

// loop principal
function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  bola1.mover();
  bola2.mover();

  colisaoBolas(bola1, bola2);

  bola1.desenhar();
  bola2.desenhar();

  requestAnimationFrame(animar);
}

animar();