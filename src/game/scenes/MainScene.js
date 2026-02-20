import Phaser from "phaser";

// Clase que define la escena principal del juego. Una "Scene" en Phaser
// agrupa la carga de assets, la creación de objetos y la lógica por frame.
export default class MainScene extends Phaser.Scene {
  constructor() {
    super("MainScene");
  }

  // preload: carga recursos (imágenes, spritesheets, audio) antes de crear objetos
  preload() {
    // Cargamos las texturas desde /public/gameAssets
    this.load.image("ground", "/gameAssets/ground.png");
    this.load.image("player", "/gameAssets/char.png");
  }

  // create: aquí se instancian los objetos del juego y se configuran físicas/controles
  create() {
    // Tiling del suelo: queremos cubrir todo el ancho del canvas con
    // repetición del sprite "ground". Para hacerlo correctamente
    // obtenemos el tamaño original del asset y calculamos cuántas
    // copias necesitamos.

    // Escalas para los assets (ajustables)
    const groundScaleX = 0.1;
    const groundScaleY = 0.1;
    const playerScale = 0.1;

    // Obtenemos tamaño original de la textura cargada
    const groundSource = this.textures.get("ground").getSourceImage();
    const tileWidth = groundSource.width;
    const tileHeight = groundSource.height;

    const displayTileW = tileWidth * groundScaleX;
    const displayTileH = tileHeight * groundScaleY;

    // Posición vertical del suelo (ajustada para quedarse un poco sobre el borde)
    const groundY = this.scale.height - displayTileH / 2 - 10;

    // Calculamos cuántos tiles hacen falta para cubrir el ancho
    const count = Math.ceil(this.scale.width / displayTileW) + 1;

    // Creamos un grupo de cuerpos estáticos y añadimos las tiles
    const groundGroup = this.physics.add.staticGroup();
    for (let i = 0; i < count; i++) {
      const x = i * displayTileW + displayTileW / 2;
      const g = groundGroup.create(x, groundY, "ground");
      g.setScale(groundScaleX, groundScaleY);
      g.refreshBody();
    }

    // Jugador: sprite con física arcade
    this.player = this.physics.add.sprite(100, 100, "player");
    this.player.setScale(playerScale);
    this.player.setCollideWorldBounds(true);

    // Aseguramos orientación por defecto (mirando a la derecha).
    // Cuando el jugador se mueva a la izquierda cambiaremos `flipX`.
    this.player.setFlipX(false);

    // Posicionar jugador justo sobre el suelo (usamos displayHeight ya escalado)
    this.player.y = groundY - displayTileH / 2 - this.player.displayHeight / 2;

    // Colisión jugador con todo el grupo de suelo
    this.physics.add.collider(this.player, groundGroup);

    // Dibujar una línea roja que muestre la 'hitbox' superior del suelo.
    // Esto ayuda a visualizar dónde colisionará el jugador.
    const graphics = this.add.graphics();
    graphics.lineStyle(2, 0xff0000);
    const hitboxY = groundY - displayTileH / 2;
    graphics.lineBetween(0, hitboxY, this.scale.width, hitboxY);

    // Controles de flechas (izquierda/derecha/salto)
    this.cursors = this.input.keyboard.createCursorKeys();
  }

  // update: lógica que se ejecuta cada frame (~60 veces por segundo)
  update() {
    const speed = 220; // velocidad horizontal del jugador

    // Movimiento horizontal según input
    if (this.cursors.left.isDown) {
      this.player.setVelocityX(-speed);
      // Mirar a la izquierda: volteamos el sprite horizontalmente
      this.player.setFlipX(true);
    } else if (this.cursors.right.isDown) {
      this.player.setVelocityX(speed);
      // Mirar a la derecha: sprite en su orientación normal
      this.player.setFlipX(false);
    } else {
      this.player.setVelocityX(0);
    }

    // Salto: solo si estamos en el suelo (blocked.down)
    if (this.cursors.up.isDown && this.player.body.blocked.down) {
      this.player.setVelocityY(-420);
    }
  }
}