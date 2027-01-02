window.MENU_DATA = [
  // ================= CREPAS & WAFFLES =================
  { id: 'cr_dulce_1', cat: 'crepas', name: 'Crepa Dulce Sencilla', price: 50, type: 'crepa_dulce', maxBases: 1, hasFruit: false, desc: '1 base a elegir + toque final de cortesía' },
  { id: 'cr_dulce_2', cat: 'crepas', name: 'Crepa Dulce Doble', price: 60, type: 'crepa_dulce', maxBases: 2, hasFruit: false, desc: '2 bases a elegir + toque final de cortesía' },
  { id: 'cr_dulce_3', cat: 'crepas', name: 'Crepa Dulce Con Fruta', price: 70, type: 'crepa_dulce', maxBases: 2, hasFruit: true, desc: '1 o 2 bases + 1 fruta a elegir' },
  { id: 'cr_sal_1', cat: 'crepas', name: 'Crepa Salada Clásica', price: 60, type: 'crepa_salada', desc: 'Jamón y queso Manchego' },
  { id: 'cr_sal_2', cat: 'crepas', name: 'Crepa Salada Peperoni', price: 60, type: 'crepa_salada', desc: 'Peperoni y queso Manchego' },
  { id: 'cr_sal_3', cat: 'crepas', name: 'Crepa Salada Hawaiana', price: 70, type: 'crepa_salada', desc: 'Jamón, queso Manchego y piña' },
  { id: 'cr_sal_4', cat: 'crepas', name: 'Crepa Artemisa', price: 80, type: 'crepa_salada', desc: 'Crepa salada con champiñones' },

  { id: 'wf_dulce_1', cat: 'crepas', name: 'Waffle Belga Sencillo', price: 40, type: 'crepa_dulce', isWaffle: true, maxBases: 1, hasFruit: false, desc: '1 base a elegir + toque final de cortesía' },
  { id: 'wf_dulce_2', cat: 'crepas', name: 'Waffle Belga Doble', price: 45, type: 'crepa_dulce', isWaffle: true, maxBases: 2, hasFruit: false, desc: '2 bases a elegir + toque final de cortesía' },
  { id: 'wf_dulce_3', cat: 'crepas', name: 'Waffle Belga Con Fruta', price: 50, type: 'crepa_dulce', isWaffle: true, maxBases: 2, hasFruit: true, desc: '1 o 2 bases + 1 fruta a elegir' },
  { id: 'wf_sal_1', cat: 'crepas', name: 'Waffle Salado Clásico', price: 50, type: 'crepa_salada', desc: 'Jamón y queso Manchego' },
  { id: 'wf_sal_2', cat: 'crepas', name: 'Waffle Salado Peperoni', price: 50, type: 'crepa_salada', desc: 'Peperoni y queso Manchego' },
  { id: 'wf_sal_3', cat: 'crepas', name: 'Waffle Salado Hawaiano', price: 55, type: 'crepa_salada', desc: 'Jamón, queso Manchego y piña' },

  // ================= ROLES ARTESANALES =================
  { id: 'rol_canela', cat: 'roles', name: 'Rol de Canela Clásico', price: 45, type: 'rol_dulce', desc: 'Horneado artesanal con canela y glaseado' },
  { id: 'rol_salado', cat: 'roles', name: 'Rol Salado', price: 60, type: 'rol_salado', flavors: ['Peperoni', 'Hawaiano'], desc: 'Rol artesanal salado con especialidad a elegir' },

  // ================= CHAPATAS =================
  { id: 'chap_amapola', cat: 'chapatas', name: 'Amapola (Jamón Serrano)', price: 139, type: 'flavor_noshot', flavors: ['Ensalada', 'Papas chips'], desc: 'Jamón serrano, queso manchego, espinaca, lechuga y tomate cherry sazonado. Preparada al momento' },
  { id: 'chap_narciso', cat: 'chapatas', name: 'Narciso (Pechuga de Pavo)', price: 119, type: 'flavor_noshot', flavors: ['Ensalada', 'Papas chips'], desc: 'Pechuga de pavo ahumada, queso manchego, lechuga y pepino. Preparada al momento' },
  { id: 'chap_amaranto', cat: 'chapatas', name: 'Amaranto (Pechuga de Pollo)', price: 129, type: 'flavor_noshot', flavors: ['Ensalada', 'Papas chips'], desc: 'Pechuga de pollo a la plancha, queso manchego, espinaca, tomate cherry sazonado y cebolla. Preparada al momento' },
  { id: 'chap_romero', cat: 'chapatas', name: 'Romero (Champiñones)', price: 119, type: 'flavor_noshot', flavors: ['Ensalada', 'Papas chips'], desc: 'Champiñones, tocino, queso manchego y vinagreta Maleza. Preparada al momento' },
  { id: 'chap_roble', cat: 'chapatas', name: 'Roble (Carnes Frías)', price: 149, type: 'flavor_noshot', flavors: ['Ensalada', 'Papas chips'], desc: 'Pechuga de pavo, jamón serrano, salami, peperoni, tomate cherry sazonado y queso manchego. Preparada al momento' },

  // ================= LATTES ESPECIALES =================
  { id: 'esp_areca', cat: 'especiales', name: 'Areca (Coconut Latte)', price: 80, type: 'special_custom', image: 'img/areca.webp', desc: 'Bebida fría, espresso, leche cremosa y coco' },
  { id: 'esp_cosmos', cat: 'especiales', name: 'Cosmos (Strawberry Matcha)', price: 85, type: 'special_custom', hasMatchaType: true, image: 'img/cosmos.webp', desc: 'Bebida fría, matcha a elegir, leche cremosa y fresa' },
  { id: 'esp_magnolia', cat: 'especiales', name: 'Magnolia (Chocolate Latte)', price: 80, type: 'special_custom', image: 'img/magnolia.webp', desc: 'Bebida fría, espresso, leche cremosa y cold foam de chocolate' },
  { id: 'esp_crisantemo', cat: 'especiales', name: 'Crisantemo (Mango Matcha)', price: 85, type: 'special_custom', hasMatchaType: true, image: 'img/crisantemo.webp', desc: 'Bebida fría, matcha a elegir, leche cremosa y mango' },
  { id: 'esp_mandragora', cat: 'especiales', name: 'Mandrágora', price: 120, type: 'mandragora', image: 'img/mandragora.webp', desc: 'Frappé chocolate abuelita + pan de muerto relleno' },
  { id: 'latte_caliente', cat: 'especiales', name: 'Latte de Sabor Caliente', type: 'sized_flavor', prices: { 'Chico': 60, 'Grande': 75 }, allowShot: true, image: 'img/latte-caliente.webp', flavors: ['Natural', 'Caramelo', 'Vainilla', 'Avellana', 'Crema Irlandesa'], desc: 'Elige tamaño y tu sabor favorito' },
  { id: 'latte_frio', cat: 'especiales', name: 'Latte de Sabor Frío', price: 75, type: 'flavor', allowShot: true, image: 'img/latte-frio.webp', flavors: ['Natural', 'Caramelo', 'Vainilla', 'Avellana', 'Crema Irlandesa'], desc: 'Elige tu sabor favorito' },

  // ================= BUBBLE TEA =================
  { id: 'bub_jacaranda', cat: 'bubble', name: 'Jacaranda (Taro Milk Tea)', price: 70, type: 'bubble', image: 'img/jacaranda.webp', desc: 'Taro, leche, té negro y tapioca' },
  { id: 'bub_helecho', cat: 'bubble', name: 'Helecho (Matcha Milk Tea)', price: 70, type: 'bubble', image: 'img/helecho.webp', desc: 'Matcha, leche, té negro y tapioca' },
  { id: 'bub_canela', cat: 'bubble', name: 'Canela (Chai Milk Tea)', price: 70, type: 'bubble', image: 'img/canela.webp', desc: 'Chai, leche, té negro y tapioca' },
  { id: 'bub_palmera', cat: 'bubble', name: 'Palmera (Coco Milk Tea)', price: 70, type: 'bubble', image: 'img/palmera.webp', desc: 'Coco, leche, té negro y tapioca' },
  { id: 'bub_alocasia', cat: 'bubble', name: 'Alocasia (Cookies & Cream)', price: 70, type: 'bubble', image: 'img/alocasia.webp', desc: 'Cookies and cream, leche, té negro y tapioca' },
  { id: 'bub_dalia', cat: 'bubble', name: 'Dalia (Moka Milk Tea)', price: 70, type: 'bubble', image: 'img/dalia.webp', desc: 'Moka, leche, té negro y tapioca' },
  { id: 'bub_girasol', cat: 'bubble', name: 'Girasol (Mango Tea)', price: 60, type: 'bubble', image: 'img/girasol.webp', desc: 'Mango, té negro y tapioca' },
  { id: 'bub_diente', cat: 'bubble', name: 'Diente de León (Maracuyá)', price: 60, type: 'bubble', image: 'img/diente-de-leon.webp', desc: 'Maracuyá, té negro y tapioca' },
  { id: 'bub_litchi', cat: 'bubble', name: 'Litchi', price: 60, type: 'bubble', image: 'img/litchi.webp', desc: 'Litchi, té negro y tapioca' },
  { id: 'bub_ternatea', cat: 'bubble', name: 'Ternatea (Matcha azul)', price: 70, type: 'bubble', image: 'img/ternatea.webp', desc: 'Matcha azul, leche, té negro y tapioca' },

  // ================= CAFETERÍA & BEBIDAS =================
  { id: 'caf_americano', cat: 'cafe', name: 'Americano', type: 'sized_flavor', prices: { 'Chico': 45, 'Grande': 60 }, desc: 'Café de especialidad recién extraído' },
  { id: 'caf_capuchino', cat: 'cafe', name: 'Capuchino', type: 'sized_flavor', prices: { 'Chico': 50, 'Grande': 65 }, desc: 'Espresso con leche vaporizada y espuma cremosa' },
  { id: 'caf_lechero', cat: 'cafe', name: 'Lechero', type: 'sized_flavor', prices: { 'Chico': 55, 'Grande': 70 }, desc: 'Café cargado con leche caliente espumada' },
  { id: 'caf_mocha', cat: 'cafe', name: 'Mocha', type: 'sized_flavor', prices: { 'Chico': 55, 'Grande': 70 }, desc: 'Espresso, cacao artesanal y leche vaporizada' },
  { id: 'caf_cap_sabor', cat: 'cafe', name: 'Capuchino de Sabor', type: 'sized_flavor', prices: { 'Chico': 60, 'Grande': 75 }, allowShot: true, flavors: ['Caramelo', 'Vainilla', 'Avellana', 'Crema Irlandesa'], desc: 'Capuchino cremoso con jarabe a elegir' },
  { id: 'sin_chocolate', cat: 'cafe', name: 'Chocolate Caliente', type: 'sized_flavor', prices: { 'Chico': 60, 'Grande': 75 }, desc: 'Cacao tradicional espumoso' },
  {
    id: 'sin_chai',
    cat: 'cafe',
    name: 'Chai Latte',
    type: 'prep_trio',
    prepOptions: [
      { name: 'Caliente Chico', price: 60 },
      { name: 'Caliente Grande', price: 70 },
      { name: 'Frío', price: 70 }
    ],
    desc: 'Infusión especiada con leche cremosa (caliente o frío)'
  },
  { id: 'sin_matcha', cat: 'cafe', name: 'Matcha Latte', type: 'sized_flavor', prices: { 'Chico': 60, 'Grande': 75 }, hasMatchaType: true, hasTempOption: true, desc: 'Té matcha ceremonial o azul con leche (caliente o frío)' },
  { id: 'sin_tisana', cat: 'cafe', name: 'Tisana Frutal', type: 'sized_flavor', prices: { 'Chico': 50, 'Grande': 65 }, flavors: ['Frutos Rojos', 'Fresa-Kiwi'], desc: 'Infusión natural de frutas deshidratadas' },

  // Frappés, Sodas, Smoothies, Malteadas y Esquimos
  {
    id: 'frp_clasico',
    cat: 'cafe',
    name: 'Frappé Clásico',
    price: 60,
    type: 'frappe',
    flavors: ['Oreo', 'Chocolate Abuelita', 'Moka', 'Chai'],
    flavorPrices: { 'Oreo': 70, 'Chocolate Abuelita': 60, 'Moka': 70, 'Chai': 60 },
    desc: 'Bebida frozen cremosa con crema batida'
  },
  { id: 'frp_premium', cat: 'cafe', name: 'Frappé Especial', price: 70, type: 'frappe', flavors: ['Café', 'Matcha'], desc: 'Bebida frozen intensa con crema batida' },
  { id: 'frp_caramelo', cat: 'cafe', name: 'Frappé Caramelo', price: 75, type: 'frappe', flavors: ['Caramelo'], desc: 'Frozen de café y caramelo con crema batida' },
  {
    id: 'frp_alcohol',
    cat: 'cafe',
    name: 'Frappé con Licor',
    price: 75,
    type: 'frappe',
    flavors: ['Crema Irlandesa', 'Rompope', 'Piña Colada', 'Baileys'],
    flavorPrices: { 'Crema Irlandesa': 75, 'Rompope': 75, 'Piña Colada': 75, 'Baileys': 80 },
    desc: 'Preparación frozen con toque de licor'
  },
  { id: 'sod_italiana', cat: 'cafe', name: 'Soda Italiana', price: 60, type: 'flavor_noshot', hasBobaToppings: true, flavors: ['Mora Azul', 'Mora Azul y Lavanda', 'Manzana Verde', 'Frutos Rojos'], desc: 'Agua mineralizada con jarabe frutal y hielo' },
  { id: 'ref_maleza', cat: 'cafe', name: 'Refresh', price: 60, type: 'flavor_noshot', hasBobaToppings: true, flavors: ['Maracuyá', 'Dragon Fruit'], desc: 'Bebida refrescante de fruta natural con hielo' },
  { id: 'smo_frutal', cat: 'cafe', name: 'Smoothie', price: 60, type: 'flavor_noshot', hasBobaToppings: true, hasGreekYogurt: true, flavors: ['Coco', 'Mango'], desc: 'Granizado frutal cremoso' },
  { id: 'mal_clasica', cat: 'cafe', name: 'Malteada Clásica', price: 60, type: 'malteada', flavors: ['Fresa', 'Vainilla', 'Chocolate'], desc: 'Batido cremoso de helado con crema batida' },
  { id: 'mal_alcohol', cat: 'cafe', name: 'Malteada con Licor', price: 75, type: 'malteada', flavors: ['Rompope', 'Piña Colada', 'Baileys'], desc: 'Batido cremoso de helado con toque de licor' },
  {
    id: 'esq_maleza',
    cat: 'cafe',
    name: 'Esquimo',
    price: 40,
    type: 'flavor_noshot',
    flavors: ['Café', 'Chocolate', 'Vainilla', 'Fresa', 'Chocolate Abuelita', 'Caramelo', 'Moka', 'Chai', 'Matcha', 'Taro', 'Rompope', 'Piña Colada'],
    flavorPrices: {
      'Café': 40,
      'Chocolate': 40,
      'Vainilla': 40,
      'Fresa': 40,
      'Chocolate Abuelita': 40,
      'Caramelo': 40,
      'Moka': 40,
      'Chai': 40,
      'Matcha': 40,
      'Taro': 40,
      'Rompope': 50,
      'Piña Colada': 50
    },
    desc: 'Bebida fría espumosa tradicional'
  },

  // ================= NUEVOS Y DE TEMPORADA =================
  { id: 'temp_frappe_jengi', cat: 'temporada', name: 'Frappé Jengi', price: 80, type: 'special_custom', desc: '' },
  { id: 'temp_ponche', cat: 'temporada', name: 'Ponche', price: 55, type: 'special_custom', desc: '' },
  { id: 'temp_tisana_ponche', cat: 'temporada', name: 'Tisana sabor Ponche de fruta', price: 65, type: 'special_custom', desc: '' },
  { id: 'temp_esfera', cat: 'temporada', name: 'Esfera', price: 80, type: 'special_custom', desc: '' },
  { id: 'temp_copo', cat: 'temporada', name: 'Copo', price: 85, type: 'special_custom', desc: '' },
  { id: 'temp_fogata', cat: 'temporada', name: 'Fogata', price: 85, type: 'special_custom', desc: '' },
  { id: 'temp_fugaz', cat: 'temporada', name: 'Fugaz', price: 80, type: 'special_custom', desc: '' },
  { id: 'temp_muerdago', cat: 'temporada', name: 'Muérdago (Refresco Flotante)', price: 80, type: 'special_custom', desc: 'Coca-Cola flotante con helado de vainilla' },
  { id: 'temp_casita', cat: 'temporada', name: 'Casita', price: 120, type: 'special_custom', desc: 'Sabor Chocolate. Incluye galletas Oreo, crema para pegar, caramelos y galletas de jengibre decorativas' }
];
