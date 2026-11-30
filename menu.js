// Menú de Gracia Café (transcrito del menú impreso). Para editar: cambia nombres, descripciones y precios aquí.
//
// Cada producto:
//   name, desc, price (número o { CH: 90, GR: 105 }), feat: true = aparece en el carrusel de arriba
//   build (opcional) = la animación "Míralo antes de pedirlo":
//     kind:   'vaso' (frío) | 'taza' (caliente) | 'pizza' | 'stack' (sándwich, se arma de abajo hacia arriba)
//     layers: lo de adentro, de abajo hacia arriba. h = grosor relativo. ice: true = cubos de hielo.
//             En stack, s = 'bread' | 'flat' | 'wavy' (lechuga, espinaca) | 'round' (rebanadas)
//     top:    lo de encima (o lo que acompaña, en stack). s = forma:
//             vaso/taza: 'cream' | 'drizzle' | 'dust' | 'slice' (rodaja en el borde)
//             pizza/stack: 'circle' | 'small' | 'square' | 'strip' | 'tri' | 'leaf' | 'ring' | 'dot'
//     c = color del ingrediente.

const BASE = [
  { n: 'Masa a la leña', c: '#e4bd80' },
  { n: 'Salsa de tomate', c: '#b5382a' },
  { n: 'Queso mozzarella', c: '#f3e2b0' },
];
const HIELO = { n: 'Hielo', c: '#dfeef0', ice: true };
const LIMONADA = { n: 'Limonada', c: '#f1ecb8', h: 1.4 };

window.GRACIA = {
  whatsapp: '526312494121',
  instagram: 'https://www.instagram.com/gracia_cafeteria/',
  address: 'Calle Hermosillo #466, Col. Kennedy, Nogales, Sonora',
  maps: 'https://maps.google.com/?q=Calle+Hermosillo+466+Colonia+Kennedy+Nogales+Sonora',

  categories: [
    {
      id: 'calientes', name: 'Calientes', items: [
        { name: 'Butter Coffee', feat: true, desc: 'Espresso, leche, leche condensada, mantequilla con un toque de canela y vainilla.', price: { CH: 90, GR: 105 },
          build: { kind: 'taza', layers: [
            { n: 'Leche condensada', c: '#f3e3bf', h: 0.4 },
            { n: 'Espresso', c: '#4a2a18', h: 0.8 },
            { n: 'Leche vaporizada', c: '#e6d3b6', h: 1.5 } ],
            top: [ { n: 'Mantequilla con canela y vainilla', c: '#b7783f', s: 'dust' } ] } },
        { name: 'Cortado', desc: 'Espresso con un chorrito de leche.', price: 45,
          build: { kind: 'taza', layers: [
            { n: 'Espresso', c: '#4a2a18', h: 1.4 },
            { n: 'Chorrito de leche', c: '#e6d3b6', h: 0.7 } ], top: [] } },
        { name: 'Capuccino', desc: 'Espresso con leche espumada.', price: { CH: 70, GR: 80 },
          build: { kind: 'taza', layers: [
            { n: 'Espresso', c: '#4a2a18', h: 0.8 },
            { n: 'Leche vaporizada', c: '#e6d6bd', h: 1 },
            { n: 'Espuma de leche', c: '#fbf7ef', h: 1.2 } ], top: [] } },
      ],
    },
    {
      id: 'rocas', name: 'A las rocas', items: [
        { name: 'Orange Coffee', feat: true, desc: 'Jugo de naranja, agua tónica, espresso y una rodaja de naranja.', price: { CH: 80, GR: 95 },
          build: { kind: 'vaso', layers: [ HIELO,
            { n: 'Jugo de naranja', c: '#f29a2e', h: 1.5 },
            { n: 'Agua tónica', c: '#f3f1dc', h: 0.7 },
            { n: 'Espresso', c: '#5a3420', h: 0.8 } ],
            top: [ { n: 'Rodaja de naranja', c: '#f29a2e', s: 'slice' } ] } },
        { name: 'Affogato', desc: 'Espresso con nieve de vainilla.', price: 80,
          build: { kind: 'taza', layers: [
            { n: 'Nieve de vainilla', c: '#f6eedb', h: 1.3 },
            { n: 'Espresso', c: '#4a2a18', h: 0.8 } ], top: [] } },
        { name: 'Coconut Espresso', desc: 'Agua de coco y espresso.', price: { CH: 80, GR: 95 },
          build: { kind: 'vaso', layers: [ HIELO,
            { n: 'Agua de coco', c: '#eef0e4', h: 1.8 },
            { n: 'Espresso', c: '#5a3420', h: 0.8 } ], top: [] } },
        { name: 'Coffee Honey Lemon', desc: 'Limón, miel de agave y espresso.', price: { CH: 75, GR: 90 },
          build: { kind: 'vaso', layers: [ HIELO,
            { n: 'Miel de agave', c: '#d9a440', h: 0.35 },
            { n: 'Limón', c: '#e4eaa0', h: 1.5 },
            { n: 'Espresso', c: '#5a3420', h: 0.8 } ],
            top: [ { n: 'Rodaja de limón', c: '#a9c84a', s: 'slice' } ] } },
        { name: 'Fresa Matcha', feat: true, desc: 'Matcha, leche y cold foam de fresa.', price: { CH: 110, GR: 125 },
          build: { kind: 'vaso', layers: [ HIELO,
            { n: 'Leche', c: '#f2ece0', h: 1.4 },
            { n: 'Matcha', c: '#86a04a', h: 1 },
            { n: 'Cold foam de fresa', c: '#f4b6c2', h: 0.6 } ], top: [] } },
        { name: 'Mango Matcha', desc: 'Matcha, leche y cold foam de mango.', price: { CH: 110, GR: 125 },
          build: { kind: 'vaso', layers: [ HIELO,
            { n: 'Leche', c: '#f2ece0', h: 1.4 },
            { n: 'Matcha', c: '#86a04a', h: 1 },
            { n: 'Cold foam de mango', c: '#f6c66a', h: 0.6 } ], top: [] } },
      ],
    },
    {
      id: 'caliente-frio', name: 'Caliente / Frío', items: [
        { name: 'Orange Latte', desc: 'Espresso con infusión de cáscara de naranja, canela, miel de agave y crema.', price: { CH: 85, GR: 100 },
          build: { kind: 'taza', layers: [
            { n: 'Miel de agave', c: '#d9a440', h: 0.3 },
            { n: 'Espresso con cáscara de naranja', c: '#5a3420', h: 0.8 },
            { n: 'Leche vaporizada', c: '#e9d6b8', h: 1.5 } ],
            top: [ { n: 'Crema', c: '#fbf6ec', s: 'cream' }, { n: 'Canela', c: '#8a5a35', s: 'dust' } ] } },
        { name: 'Americano', desc: 'Espresso y agua caliente.', price: { CH: 45, GR: 55 },
          build: { kind: 'taza', layers: [
            { n: 'Espresso', c: '#4a2a18', h: 1 },
            { n: 'Agua caliente', c: '#6e4428', h: 2.2 } ], top: [] } },
        { name: 'Latte', desc: 'Espresso y leche.', price: { CH: 75, GR: 85 },
          build: { kind: 'taza', layers: [
            { n: 'Espresso', c: '#4a2a18', h: 0.6 },
            { n: 'Leche vaporizada', c: '#ead9c0', h: 2 },
            { n: 'Espuma de leche', c: '#fbf7ef', h: 0.4 } ], top: [] } },
        { name: 'Mocha / Mocha blanco', feat: true, desc: 'Espresso, chocolate, leche y crema batida.', price: { CH: 82, GR: 93 },
          build: { kind: 'taza', layers: [
            { n: 'Chocolate', c: '#3a2016', h: 0.5 },
            { n: 'Espresso', c: '#5a3420', h: 0.6 },
            { n: 'Leche vaporizada', c: '#d6bd9c', h: 1.6 } ],
            top: [ { n: 'Crema batida', c: '#fbf6ec', s: 'cream' }, { n: 'Jarabe de chocolate', c: '#3a2016', s: 'drizzle' } ] } },
        { name: 'Dirty Chai', desc: 'Chai, leche y espresso.', price: { CH: 85, GR: 100 },
          build: { kind: 'taza', layers: [
            { n: 'Chai', c: '#b98a5a', h: 1 },
            { n: 'Leche vaporizada', c: '#e9dcc6', h: 1.4 },
            { n: 'Espresso', c: '#4a2a18', h: 0.6 } ], top: [] } },
        { name: 'Chai Latte', desc: 'Chai y leche.', price: { CH: 80, GR: 95 },
          build: { kind: 'taza', layers: [
            { n: 'Chai', c: '#b98a5a', h: 1 },
            { n: 'Leche vaporizada', c: '#ecdfca', h: 1.5 },
            { n: 'Espuma de leche', c: '#fbf7ef', h: 0.4 } ], top: [] } },
        { name: 'Matcha Latte', desc: 'Matcha y leche.', price: { CH: 100, GR: 115 },
          build: { kind: 'taza', layers: [
            { n: 'Matcha', c: '#7f9a45', h: 1 },
            { n: 'Leche vaporizada', c: '#e4e6c9', h: 1.5 },
            { n: 'Espuma de leche', c: '#f6f6e9', h: 0.5 } ], top: [] } },
      ],
    },
    {
      id: 'otros', name: 'Refresh', items: [
        { name: 'Blue Refresh', feat: true, desc: 'Blueberry, limonada y extracto de mango.', price: { CH: 75, GR: 88 },
          build: { kind: 'vaso', layers: [ HIELO,
            { n: 'Extracto de mango', c: '#f2b13a', h: 0.4 }, LIMONADA,
            { n: 'Blueberry', c: '#5b4b9a', h: 1 } ], top: [] } },
        { name: 'Mango Refresh', desc: 'Mango, limonada y extracto de mango.', price: { CH: 75, GR: 88 },
          build: { kind: 'vaso', layers: [ HIELO,
            { n: 'Extracto de mango', c: '#f2b13a', h: 0.4 }, LIMONADA,
            { n: 'Mango', c: '#f5a524', h: 1 } ], top: [] } },
        { name: 'Fresa Refresh', desc: 'Fresa, limonada rosa y extracto de fresa.', price: { CH: 75, GR: 88 },
          build: { kind: 'vaso', layers: [ HIELO,
            { n: 'Extracto de fresa', c: '#c22a3e', h: 0.4 },
            { n: 'Limonada rosa', c: '#f6c0c6', h: 1.5 },
            { n: 'Fresa', c: '#d8394b', h: 0.8 } ], top: [] } },
        { name: 'Baby Blue Refresh', desc: 'Blue Curaçao y limonada.', price: { CH: 75, GR: 88 },
          build: { kind: 'vaso', layers: [ HIELO, LIMONADA,
            { n: 'Blue Curaçao', c: '#2fa3d6', h: 1.1 } ],
            top: [ { n: 'Rodaja de limón', c: '#a9c84a', s: 'slice' } ] } },
        { name: 'Passion Fruit Refresh', desc: 'Té de hibiscus, extracto de passion fruit y limonada.', price: { CH: 75, GR: 88 },
          build: { kind: 'vaso', layers: [ HIELO,
            { n: 'Extracto de passion fruit', c: '#f0b429', h: 0.5 }, LIMONADA,
            { n: 'Té de hibiscus', c: '#b0274a', h: 1 } ], top: [] } },
      ],
    },
    {
      id: 'frappes', name: 'Frappés', items: [
        { name: 'Frappé', desc: 'Café con leche y hielo granizado.', price: { CH: 80, GR: 90 },
          build: { kind: 'vaso', layers: [
            { n: 'Espresso', c: '#5a3420', h: 0.5 },
            { n: 'Leche con hielo granizado', c: '#d8bf9f', h: 2.3 } ], top: [] } },
      ],
    },
    {
      id: 'tes', name: 'Tés', items: [
        { name: 'Hibiscus', desc: 'Té de infusión sabor raspberry-hibiscus.', price: { CH: 35, GR: 40 } },
        { name: 'Jengibre-limón', desc: 'Té de infusión sabor jengibre-limón.', price: { CH: 35, GR: 40 } },
        { name: 'Menta', desc: 'Té de infusión sabor menta y té verde.', price: { CH: 35, GR: 40 } },
      ],
    },
    {
      id: 'refrescos', name: 'Refrescos', items: [
        { name: 'Refrescos de lata', desc: 'Coca-Cola, Coca-Cola Zero, Coca-Cola Light, Fanta Naranja y Sprite.', price: 35 },
        { name: 'Aguas frescas embotelladas', desc: '', price: 35 },
      ],
    },
    {
      id: 'pizzas', name: 'Pizzas a la leña', dark: true,
      pills: { title: 'Ingredientes a elegir · $20 cada extra', items: ['Pepperoni', 'Jamón', 'Salchicha', 'Pimientos', 'Cebolla blanca', 'Tocino', 'Cereza', 'Tomate', 'Champiñón', 'Arúgula', 'Elote', 'Jalapeño', 'Piña', 'Aceituna negra'] },
      items: [
        { name: 'Pepperoni', desc: '', price: 180,
          build: { kind: 'pizza', layers: BASE, top: [ { n: 'Pepperoni', c: '#9e3324', s: 'circle' } ] } },
        { name: 'Pizza Gracia', desc: '2 ingredientes a elegir.', price: 180 },
        { name: 'Hawaiana', desc: 'Jamón, piña y cereza.', price: 220,
          build: { kind: 'pizza', layers: BASE, top: [
            { n: 'Jamón', c: '#e7a3a0', s: 'square' }, { n: 'Piña', c: '#f2cf4f', s: 'tri' }, { n: 'Cereza', c: '#c4182c', s: 'small' } ] } },
        { name: 'Italiana', feat: true, desc: 'Chile morrón, cebolla, tomate, champiñón natural, arúgula, aceite de oliva, elote y aceituna negra.', price: 230,
          build: { kind: 'pizza', layers: BASE, top: [
            { n: 'Chile morrón', c: '#d33b2c', s: 'strip' }, { n: 'Cebolla', c: '#ece0ea', s: 'ring' },
            { n: 'Tomate', c: '#d9473a', s: 'circle' }, { n: 'Champiñón', c: '#cdb592', s: 'small' },
            { n: 'Elote', c: '#f2cf4f', s: 'dot' }, { n: 'Aceituna negra', c: '#2b2620', s: 'ring' },
            { n: 'Arúgula', c: '#4f7a2c', s: 'leaf' }, { n: 'Aceite de oliva', c: '#c9a43a', s: 'dot' } ] } },
        { name: 'Mexicana', desc: 'Morrón, tocino, cebolla, tomate y jalapeño.', price: 220,
          build: { kind: 'pizza', layers: BASE, top: [
            { n: 'Morrón', c: '#d33b2c', s: 'strip' }, { n: 'Tocino', c: '#a8503a', s: 'strip' },
            { n: 'Cebolla', c: '#ece0ea', s: 'ring' }, { n: 'Tomate', c: '#d9473a', s: 'circle' }, { n: 'Jalapeño', c: '#5d8a32', s: 'ring' } ] } },
      ],
    },
    {
      id: 'sandwiches', name: 'Sándwiches & más', items: [
        { name: 'Baguette de jamón', feat: true, desc: 'Jamón de pavo, queso manchego, tomate, espinaca o lechuga, pepino y aguacate, acompañado de papitas crujientes.', price: 125,
          build: { kind: 'stack', layers: [
            { n: 'Baguette', c: '#d9a35e', s: 'bread', h: 1.3 },
            { n: 'Jamón de pavo', c: '#e7a3a0', s: 'flat', h: 0.6 },
            { n: 'Queso manchego', c: '#f2d27a', s: 'flat', h: 0.45 },
            { n: 'Tomate', c: '#d9473a', s: 'round', h: 0.55 },
            { n: 'Espinaca o lechuga', c: '#5f8f3a', s: 'wavy', h: 0.5 },
            { n: 'Pepino', c: '#9cc46b', s: 'round', h: 0.5 },
            { n: 'Aguacate', c: '#a9c25a', s: 'flat', h: 0.5 },
            { n: 'Baguette', c: '#d9a35e', s: 'bread', h: 1.3 } ],
            top: [ { n: 'Papitas crujientes', c: '#e9c25a', s: 'tri' } ] } },
        { name: 'Tuna / Pechuga Sándwich', desc: 'Atún o pechuga de pollo, lechuga, tomate, pepino, aguacate, mayonesa y huevo cocido.', price: 95,
          build: { kind: 'stack', layers: [
            { n: 'Pan', c: '#e2b878', s: 'bread', h: 1 },
            { n: 'Mayonesa', c: '#fbf3d8', s: 'flat', h: 0.25 },
            { n: 'Atún o pechuga', c: '#e8d9b5', s: 'flat', h: 0.7 },
            { n: 'Huevo cocido', c: '#fff6dc', s: 'round', h: 0.55 },
            { n: 'Aguacate', c: '#a9c25a', s: 'flat', h: 0.45 },
            { n: 'Pepino', c: '#9cc46b', s: 'round', h: 0.45 },
            { n: 'Tomate', c: '#d9473a', s: 'round', h: 0.5 },
            { n: 'Lechuga', c: '#7fae47', s: 'wavy', h: 0.5 },
            { n: 'Pan', c: '#e2b878', s: 'bread', h: 1 } ], top: [] } },
        { name: 'Avocado Toast', desc: 'Pan tostado de masa madre, aguacate, queso feta, tomate, cebolla morada y espinaca.', price: 105,
          build: { kind: 'stack', layers: [
            { n: 'Pan de masa madre', c: '#c98d4e', s: 'bread', h: 1.4 },
            { n: 'Aguacate', c: '#a9c25a', s: 'flat', h: 0.8 },
            { n: 'Espinaca', c: '#4f7a2c', s: 'wavy', h: 0.45 },
            { n: 'Tomate', c: '#d9473a', s: 'round', h: 0.5 },
            { n: 'Cebolla morada', c: '#9b4d7a', s: 'flat', h: 0.25 },
            { n: 'Queso feta', c: '#f7f5ee', s: 'round', h: 0.4 } ], top: [] } },
        { name: 'Molletes', desc: 'Pan de baguette tostado, frijoles caseros, queso manchego y tocino.', price: 85,
          build: { kind: 'stack', layers: [
            { n: 'Baguette tostado', c: '#d9a35e', s: 'bread', h: 1.3 },
            { n: 'Frijoles caseros', c: '#5a3a2a', s: 'flat', h: 0.6 },
            { n: 'Queso manchego', c: '#f2d27a', s: 'flat', h: 0.5 },
            { n: 'Tocino', c: '#a8503a', s: 'wavy', h: 0.45 } ], top: [] } },
      ],
    },
    {
      id: 'postres', name: 'Postres', note: 'La mayoría de los postres se sirven calientes y con crema batida.', items: [
        { name: 'Crepas', desc: '3 mini crepas con 2 toppings a elegir.', price: 95 },
        { name: 'Pastel de la casa', desc: '1 rebanada de pastel (sujeto a disponibilidad).', price: 70 },
        { name: 'Galletas de avena', desc: 'Paquete con 3 galletas de chispas de chocolate o arándano.', price: 45 },
        { name: 'Tartas', desc: 'Manzana, frutos rojos o piña.', price: 65 },
        { name: 'Galleta big chips', desc: 'Incluye una bola de nieve de vainilla.', price: 65 },
        { name: 'Rol de canela', desc: '', price: 65 },
        { name: 'Rol de zanahoria', desc: '', price: 70 },
        { name: 'Mostachón', desc: '', price: 70 },
        { name: 'Chocoflan', desc: '', price: 65 },
        { name: 'Cheesecake', desc: '', price: 65 },
      ],
    },
  ],

  // Tablas de extras (precios del menú impreso; revisar los más pequeños con el cliente)
  extras: [
    { title: 'Leches', items: [['Entera', '—'], ['Deslactosada', '—'], ['Avena', 15], ['Almendra', 12], ['Coco', 12]] },
    { title: 'Sabores', items: [['Vainilla', 10], ['Caramelo', 10], ['Avellana', 10], ['Brown Sugar', 10], ['Mocha', 10], ['Mocha blanco', 10], ['Coco', 10]] },
    { title: 'Extras', items: [['Shot espresso', 10], ['Bola de nieve', 15], ['Miel de agave', 10]] },
    { title: 'Toppings', items: [['Nuez', 10], ['Almendra', 10], ['Arándano', 10], ['Nutella', 10], ['Cajeta', 10], ['Queso crema', 10], ['Lechera', 10]] },
  ],
  notes: [
    'Las bebidas llevan leche regular y no tienen sabor; por cada extra, leche diferente o sabor añadido hay un costo adicional.',
    'Sujetos a disponibilidad.',
  ],
};
