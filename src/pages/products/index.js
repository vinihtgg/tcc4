import React, { useRef, useState } from 'react';
import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  Text,
  FlatList,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import { Header } from '../header/index';
import { Footer } from '../footer/index';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '../../context/FavoritesContext';

import M1 from '../../assets/M/M1.webp'
import M2 from '../../assets/M/M2.webp'
import M3 from '../../assets/M/M3.webp'
import M4 from '../../assets/M/M4.webp'
import M5 from '../../assets/M/M5.webp'
import M6 from '../../assets/M/M6.webp'
import M7 from '../../assets/M/M7.webp'
import M8 from '../../assets/M/M8.webp'
import M9 from '../../assets/M/M9.webp'


const screenWidth = Dimensions.get('window').width;

const products = [
 {
    id: '17',
    name: 'Mouse Gamer Redragon Cobra Cypher Lite RGB 12800 DPI',
    price: 'R$ 107,91',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/09/m611-rgb-cobra-cypher-lite-rgb-preto-imagem-1-fundo-preto-700x700.webp',
    info: 'Iluminação: RGB com várias cores e modos.\nDesign: Ergonômico, com botões laterais programáveis.\nErgonomia: Confortável para longas sessões de uso.\nConexão: Fio (USB).\nOutros: Possui sensor de alta precisão (até 12800 DPI), sendo ideal para jogos competitivos. Conta com software para customização de macros e iluminação.'
  },
  {
    id: '18',
    name: 'Mousepad Gamer Speed Preto 900x400x3mm Extra Grande',
    price: 'R$ 31,41',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/06/mousepad-XXL-all-black-700x700.jpg.webp',
    info: 'Superfície: Deslizamento suave e rápido, ideal para jogos que exigem movimentos ágeis.\nTamanho: Extra grande (900x400mm), oferece muito espaço para o mouse e teclado.\nEspessura: 3mm, proporciona conforto e estabilidade.\nBase: Borracha antiderrapante, evita que o mousepad escorregue durante o uso.\nOutros: Costura nas bordas para maior durabilidade. Design minimalista na cor preta.'
  },
  {
    id: '14',
    name: 'MOUSE GAMER COBRA RGB ROSA COM BRANCO',
    price: 'R$ 76,00',
    image: 'https://cdn.awsli.com.br/2500x2500/1318/1318167/produto/225712938/m711pw-1-q1t3jueslf.png',
    info: 'Iluminação: RGB com várias cores e modos.\nDesign: Estiloso, nas cores rosa e branco.\nErgonomia: Confortável e leve, ideal para longas sessões de uso.\nConexão: Fio (USB).\nOutros: Ideal para quem busca um bom custo-benefício, com boa resposta para jogos casuais.'
  },
  {
    id: '16',
    name: 'Teclado Mecanico 75% Preto Abnt2 Switch Marrom',
    price: 'R$ 299,00',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/05/teclado-kalkan-klk00016-blaze-pro-gasket-rgb-preto-imagem-1-fundo-preto-700x700.webp',
    info: 'Switches: Switches mecânicos marrons (feedback tátil e silencioso).\nLayout: Compacto (75% das teclas de um teclado convencional).\nIluminação: RGB com diversas opções de personalização.\nTeclas: Duráveis e com alta taxa de resposta, projetado para jogos e digitação.\nConexão: Fio (USB).\nDesign: Compacto e robusto, ideal para setups mais compactos.'
  },
  {
    id: '25',
    name: 'Teclado Magnetico Kumara Pro Rgb Preto Switch Marrom V2 Abnt2 Tkl',
    price: 'R$ 269,00',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/02/teclado-redragon-k552rgb-1-kumara-preto-rgb-imagem-4-fundo-preto-700x700.webp',
    info: 'Tipo de Teclado: Magnético, com switches Marrons V2, ideais para digitação e jogos.\nDesign: TKL (Tenkeyless), sem o teclado numérico, economizando espaço.\nConexão: Fio (USB).\nIluminação: RGB personalizável.\nLayout: ABNT2.\nOutros: Alta durabilidade e tempo de resposta rápido, perfeito para jogadores competitivos.'
  },
  {
    id: '27',
    name: 'Teclado Mecânico Redragon Daksa K576R TKL Sw Marrom Rainbow',
    price: 'R$ 170,00',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/08/k576r-1-daksa-rainbow-imagem-1-fundo-preto-700x700.webp',
    info: 'Tipo de Teclado: Mecânico, switches Marrons, experiência tátil suave.\nDesign: TKL (sem teclado numérico), otimiza espaço e melhora ergonomia.\nIluminação: Rainbow personalizável.\nConexão: Fio (USB).\nOutros: Resistente a respingos, estrutura robusta, ideal para teclado compacto e durável.'
  },
  {
    id: '34',
    name: 'Headset Gamer Redragon Branco H888W 40mm BT',
    price: 'R$ 261,98',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/08/h888w-luce-branco-6950376726278-imagem-1-fundo-preto-700x700.webp',
    info: 'Áudio: Drivers de 40mm, som imersivo e graves equilibrados.\nMicrofone: Integrado, ajustável e com boa captação de voz.\nConforto: Espumas macias e arco ajustável.\nConexão: Sem fio via Bluetooth, opção de cabo USB.\nBateria: Longa duração.\nOutros: Design moderno em branco, compatível com PCs, consoles e dispositivos móveis.'
  },
  {
    id: '35',
    name: 'Headset Gamer Kalkan Ragnar Preto Sem Fio Bluetooth Rgb',
    price: 'R$ 269,99',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/05/headset-kalkan-klk00025-ragnar-rgb-preto-71-imagem-1-fundo-preto-700x700.webp',
    info: 'Áudio: Drivers de alta qualidade, som imersivo com graves equilibrados.\nMicrofone: Flexível e destacável.\nConforto: Almofadas macias e arco ajustável.\nConexão: Sem fio via Bluetooth.\nIluminação: RGB personalizável.\nOutros: Design moderno e resistente, ideal para gamers que buscam estilo e desempenho.'
  },
  {
    id: '7',
    name: 'monitor com tela curva de 34 polegadas, 240Hz',
    price: 'R$ 959,99',
    image: 'https://www.mundoconectado.com.br/wp-content/uploads/2023/08/Novo-monitor-ASUS-Divulgacao-ASUS-912x569.jpg',
    info: 'Tela: Curva de 34 polegadas, ultrawide, alta imersão.\nResolução: 3440x1440.\nTaxa de atualização: 240Hz.\nConectividade: HDMI e DisplayPort.\nErgonomia: Ajuste de inclinação e altura.\nOutros: Ideal para gamers e profissionais que buscam desempenho e imersão visual.'
  },
  {
    id: '40',
    name: 'Headset Redragon Skuld PRO Gamer Preto Sem Fio BLUETOOTH USB',
    price: 'R$ 305,95',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/05/headset-redragon-h878bg-skuld-pro-imagem-1-fundo-preto-700x700.webp',
    info: 'Áudio: Drivers de alta qualidade com som imersivo e graves equilibrados.\nMicrofone: Flexível e destacável.\nConforto: Almofadas macias e arco ajustável.\nConexão: Bluetooth ou USB.\nIluminação: RGB personalizável.\nOutros: Design moderno, resistente e estiloso, perfeito para gamers.'
  },
];

const products_x = [
  {
    id: '17',
    name: 'Mouse Gamer Redragon Cobra Cypher Lite RGB 12800 DPI ',
    price: 'R$ 107,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/09/m611-rgb-cobra-cypher-lite-rgb-preto-imagem-1-fundo-preto-700x700.webp',
    info: 'Iluminação: RGB com várias cores e modos.\n Design: Ergonômico, com botões laterais programáveis.\n Ergonomia: Confortável para longas sessões de uso.\n Conexão: Fio (USB).\n Outros: Possui sensor de alta precisão (até 12800 DPI), sendo ideal para jogos competitivos. Conta com software para customização de macros e iluminação.',
  },
  {
    id: '18',
    name: 'Mousepad Gamer Speed Preto 900x400x3mm Extra Grande',
    price: 'R$ 31,41',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/06/mousepad-XXL-all-black-700x700.jpg.webp',
    info: 'Superfície: Deslizamento suave e rápido, ideal para jogos que exigem movimentos ágeis.\n Tamanho: Extra grande (900x400mm), oferece muito espaço para o mouse e teclado.\n Espessura: 3mm, proporciona conforto e estabilidade.\n Base: Borracha antiderrapante, evita que o mousepad escorregue durante o uso.\n Outros: Costura nas bordas para maior durabilidade. Design minimalista na cor preta.',
  },
  {
    id: '14',
    name: 'MOUSE GAMER COBRA RGB ROSA COM BRANCO ',
    price: 'R$ 76,00',
    image:
      'https://cdn.awsli.com.br/2500x2500/1318/1318167/produto/225712938/m711pw-1-q1t3jueslf.png',
    info: 'Iluminação: RGB com várias cores e modos.\n Design: Estiloso, nas cores rosa e branco.\n Ergonomia: Confortável e leve, ideal para longas sessões de uso.\n Conexão: Fio (USB).\n Outros: Ideal para quem busca um bom custo-benefício, com boa resposta para jogos casuais.',
  },
  {
    id: '13',
    name: 'Mouse Redragon Reaping Plus Preto',
    price: 'R$ 260,90',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/07/mouse-reaping-plus-preto-m987p-k-redragon-imagem-2-fundo-preto-700x700.webp',
    info: 'Sensor: Alta precisão (geralmente até 16000 DPI).\n Botões: 8 botões programáveis.\n Iluminação: RGB personalizável.\n Ergonomia: Design ergonômico, ideal para sessões de jogos longas.\n Conexão: Fio (USB).\n Outros: Ajuste de DPI com controles rápidos, ideal para jogos que exigem alta precisão.',
  },
  {
    id: '19',
    name: 'Mousepad Redragon Speed 900x400x3mm V2 Preto',
    price: 'R$ 123,00',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/05/mousepad-900x400x3mm-xeon-redragon-imagem-1-fundo-preto-700x700.webp',
    info: 'Tamanho: 900x400mm (grande área para movimentos amplos do mouse).\n Espessura: 3mm.\n Superfície: Superfície de alta performance, suave, permitindo deslizar preciso e rápido do mouse.\n Base: Antiderrapante para estabilidade durante o uso.\n Cor: Preto, com o logo da Redragon.',
  },
  {
    id: '20',
    name: 'Mouse Pad Redragon Neptune X RGB 800X300X4mm',
    price: 'R$ 119,99',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2017/06/P033-1.png',
    info: 'Iluminação: RGB com 10 modos de iluminação.\n Superfície: Deslizamento rápido e preciso, otimizado para sensores ópticos e a laser.\n Tamanho: Grande (800x300mm), ideal para quem precisa de mais espaço para o mouse e teclado.\n Espessura: 4mm, oferece conforto e estabilidade. \n Base: Borracha antiderrapante, garante que o mousepad não se mova durante o uso. \n Outros: Borda com costura reforçada para maior durabilidade.',
  },
  {
    id: '21',
    name: 'Mousepad Gamer Speed Mapa Mundi Matrix 900x400x3mm Preto',
    price: 'R$ 31,41',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/06/mousepad-mapa-mundi-xxl-700x700.jpg.webp',
    info: 'Design: Estampa de mapa-múndi no estilo "Matrix", na cor preta e verde. Adiciona um toque único ao setup.\n Superfície: Deslizamento suave e rápido, ideal para jogos que exigem movimentos precisos.\n Tamanho: Extra grande (900x400mm), acomoda teclado e mouse, oferecendo amplo espaço para movimentação.\n Espessura: 3mm, proporciona conforto para o pulso e estabilidade durante o uso.\n Base: Emborrachada e antiderrapante, evita que o mousepad escorregue na mesa.\n Outros: Borda com costura para maior durabilidade.',
  },
  {
    id: '22',
    name: 'Mouse Gamer Redragon X Harry Potter Cobra RGB Gryffindor',
    price: 'R$ 152,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/09/hp-711g-cobra-hogwarts-gryffindor-hp-711g-imagem-2-fundo-preto-700x700.webp',
    info: 'Design: Temático, com as cores e o emblema da casa Gryffindor de Harry Potter.\n Iluminação: RGB personalizável, combinando com o tema do mouse.\n Ergonomia: Formato ergonômico, ideal para longas sessões de uso. Possui botões laterais.\n Conexão: Fio (USB).\n Outros: Possui sensor de alta precisão e pode ter DPI ajustável, sendo uma opção para fãs da saga Harry Potter que também buscam um bom desempenho em jogos.',
  },
  {
    id: '23',
    name: 'Mouse Gamer Redragon X Harry Potter Cobra RGB Ravenclaw',
    price: 'R$ 170,00',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/09/hp-711r-cobra-hogwarts-ravenclaw-hp-711r-imagem-1-fundo-preto-700x700.webp',
    info: 'Design: Temático, com as cores e o emblema da casa Corvinal de Harry Potter.\n Iluminação: RGB personalizável, com diferentes modos, para combinar com o estilo do mouse.\n Ergonomia: Formato ergonômico, ideal para longas sessões de uso. Possui botões laterais programáveis.\n Conexão: Fio (USB).\n Outros: Possui sensor de alta precisão com DPI ajustável, o que o torna ideal para jogos competitivos. Perfeito para fãs da saga Harry Potter que buscam um mouse de alta performance.',
  },
  {
    id: '24',
    name: 'Mouse Gamer Redragon Bomber M722 – 12400 DPI Preto PIXELART',
    price: 'R$ 89,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/09/m722-mouse-gamer-redragon-bomber-imagem-1-fundo-preto-700x700.webp',
    info: 'Iluminação: RGB personalizável com vários modos de iluminação.\n Design: Ergonômico, na cor preta, com visual diferenciado e botões laterais programáveis.\n Conexão: Fio (USB).\n Ergonomia: Confortável para longas horas de jogo.\n Outros: Possui sensor de alta precisão de até 12400 DPI, ideal para quem busca performance em jogos competitivos. Possui software para customização de macros e efeitos de iluminação.',
  },
];

const products_y = [
  {
    id: '16',
    name: 'Teclado Mecanico 75% Preto Abnt2 Switch Marrom',
    price: 'R$ 299,00',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/05/teclado-kalkan-klk00016-blaze-pro-gasket-rgb-preto-imagem-1-fundo-preto-700x700.webp',
    info: 'Switches: Switches mecânicos marrons (feedback tátil e silencioso).\n Layout: Compacto (75% das teclas de um teclado convencional).\n Iluminação: RGB com diversas opções de personalização.\n Teclas: Duráveis e com alta taxa de resposta, projetado para jogos e digitação.\n Conexão: Fio (USB).\n Design: Compacto e robusto, ideal para setups mais compactos.',
  },
    {
    id: '25',
    name: 'Teclado Magnetico Kumara Pro Rgb Preto Switch Marrom V2 Abnt2 Tkl',
    price: 'R$ 269,00',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/02/teclado-redragon-k552rgb-1-kumara-preto-rgb-imagem-4-fundo-preto-700x700.webp',
    info: 'Tipo de Teclado: Magnético, com switches Marrons V2, ideais para digitação e jogos. Proporciona um bom retorno tátil com um som suave.\n Design: TKL (Tenkeyless), sem o teclado numérico, o que economiza espaço na mesa.\n Conexão: Fio (USB).\n Iluminação: RGB personalizável com vários modos e efeitos.\n Layout: ABNT2 (com a tecla Ç), ideal para o padrão de digitação brasileiro.\n Outros: Possui tecnologia magnética que oferece uma alta durabilidade e tempo de resposta rápido, perfeito para jogadores competitivos.',
  },
    {
    id: '26',
    name: 'Teclado Mecanico Gamer Kalkan Drakar 65% Rainbow Sw. Brown Abnt2',
    price: 'R$ 134,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/05/teclado-kalkan-klk000052-drakar-65-rainbow-imagem-2-fundo-preto-700x700.webp',
info: 'Tipo de Teclado: Mecânico, com switches Marrons, que proporcionam uma ótima resposta tátil para jogos e digitação, sem o clique alto.\n Design: 65%, um formato compacto que remove a área numérica e as teclas de navegação, economizando espaço na mesa.\n Iluminação: Rainbow, com efeitos de iluminação vibrantes e coloridos, que podem ser personalizados.\n Conexão: Fio (USB).\n Layout: ABNT2 (com a tecla Ç), ideal para o padrão de digitação brasileiro.\n Outros: Ideal para quem busca um teclado de alta performance em um formato pequeno, combinando funcionalidade e estética.',
  },
    {
    id: '27',
    name: 'Teclado Mecânico Redragon Daksa K576R TKL Sw Marrom Rainbow',
    price: 'R$ 170,00',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/08/k576r-1-daksa-rainbow-imagem-1-fundo-preto-700x700.webp',
    info: 'Tipo de Teclado: Mecânico, com switches Marrons, que proporcionam uma experiência tátil suave e silenciosa, ideal para digitação e jogos.\n Design: TKL (Tenkeyless), sem o teclado numérico, o que otimiza o espaço na sua mesa e melhora a ergonomia.\n Iluminação: Rainbow com efeitos e cores personalizáveis.\n Conexão: Fio (USB).\n Outros: Resistente a respingos, garantindo maior durabilidade. Construído em metal, o que o torna robusto. É uma ótima opção para quem busca um teclado compacto e durável.',
  },
    {
    id: '28',
    name: 'Teclado Mecânico Redragon Horus Mini K632-RGB 60% Sw Brown',
    price: 'R$ 269,00',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/08/k632-rgb-pt-brown-horus-mini-imagem-3-fundo-preto-700x700.webp',
    info: 'Iluminação: RGB com várias cores e efeitos personalizáveis.\n Design: Compacto 60%, moderno e minimalista, na cor preta.\n Switches: Mecânicos Brown, oferecendo resposta tátil suave e silenciosa.\n Ergonomia: Estrutura leve e prática, ideal para setups com pouco espaço.\n Conexão: Cabo USB-C destacável.\n Outros: Indicado para quem busca um teclado portátil, durável e eficiente para jogos e digitação.',
  },
    {
    id: '29',
    name: 'Teclado Mecanico Redragon Kala Rgb Switch Marrom Full Size Abnt2',
    price: 'R$ 314,00',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/05/teclado-redragon-k557rgb-kala-rgb-abnt2-imagem-2-fundo-preto-700x700.webp',
    info: 'Iluminação: RGB com múltiplos modos de luz personalizáveis.\n Design: Layout Full Size ABNT2, robusto e elegante.\n Switches: Mecânicos Brown, com resposta tátil equilibrada e silenciosa.\n Ergonomia: Construção sólida e apoio confortável para longas sessões.\n Conexão: Cabo USB resistente.\n Outros: Ideal para quem busca desempenho completo em jogos e produtividade no dia a dia.',
  },
    {
    id: '30',
    name: 'Teclado Mecanico Draconic Pro Sunrise Sw Marrom ABNT2 k530',
    price: 'R$ 376,29',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/07/teclado-redragon-k530-draconic-pro-rgb-am-bco-cnz-switch-marrom-imagem-4-fundo-preto-700x700.webp',
    info: 'Iluminação: RGB vibrante com diversos efeitos customizáveis.\n Design: Compacto 60%, em cores preto, cinza e laranja, estilo Sunrise.\n Switches: Mecânicos Brown, oferecendo feedback tátil suave e silencioso.\n Ergonomia: Estrutura leve e portátil, ideal para setups minimalistas.\n Conexão: Sem fio (Bluetooth) e com fio (USB-C destacável).\n Outros: Versátil para jogos e uso diário, com layout ABNT2 e ótima durabilidade.'
,
  },
    {
    id: '31',
    name: 'Teclado Mecanico Gamer Redragon Dark Avenger – Rainbow Sw Black Abnt2',
    price: 'R$ 206,00',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/02/teclado-redragon-k568r-dark-avenger-rainbow-imagem-4-fundo-preto-700x700.webp',
    info: 'Iluminação: Efeito Rainbow fixo, com várias cores em destaque.\n Design: Compacto Tenkeyless (sem teclado numérico), em layout ABNT2.\n Switches: Mecânicos Black, lineares e com acionamento rápido.\n Ergonomia: Estrutura resistente, ideal para longas sessões de jogo.\n Conexão: Cabo USB reforçado.\n Outros: Excelente custo-benefício, com foco em desempenho para games competitivos.'
,
  },
    {
    id: '32',
    name: 'Teclado Mecanico Gamer Redragon Fizz Pro Rgb S/fio Bt Sw Marrom Abnt2 60%',
    price: 'R$ 269,00',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/04/teclado-redragon-fizz-imagem-5-fundo-preto-700x700.webp',
    info: 'Iluminação: Efeito Rainbow fixo, com várias cores em destaque.\n Design: Compacto Tenkeyless (sem teclado numérico), em layout ABNT2.\n Switches: Mecânicos Black, lineares e com acionamento rápido.\n Ergonomia: Estrutura resistente, ideal para longas sessões de jogo.\n Conexão: Cabo USB reforçado.\n Outros: Excelente custo-benefício, com foco em desempenho para games competitivos.'
,
  },
     {
    id: '33',
    name: 'Teclado Membrana Gamdias Ares P2 Abnt2 Preto',
    price: 'R$ 80,00',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/02/teclado-ares-p2a-abnt2-membrana-gamdias-imagem-1-fundo-preto-700x700.webp',
    info: 'Iluminação: Retroiluminação multicolorida com efeitos ajustáveis.\n Design: Layout Full Size ABNT2, na cor preta, com estilo gamer.\n Teclas: Membrana silenciosa, com boa durabilidade e resposta rápida.\n Ergonomia: Construção confortável para uso prolongado.\n Conexão: Cabo USB.\n Outros: Opção acessível para quem busca um teclado gamer estiloso e funcional.'
,
  }, 
];

const products_z = [
  {
    id: '7',
    name: 'monitor com tela curva de 34 polegadas, 240Hz',
    price: 'R$ 959,99',
    image:
      'https://www.mundoconectado.com.br/wp-content/uploads/2023/08/Novo-monitor-ASUS-Divulgacao-ASUS-912x569.jpg',
    info: 'Tela: Curva de 34 polegadas, ultrawide, com alta imersão.\n Resolução: Alta definição (geralmente 3440x1440) para imagens nítidas.\n Taxa de atualização: 240Hz, ideal para jogos competitivos e ação rápida.\n Conectividade: HDMI e DisplayPort, com suporte a múltiplas entradas.\n Ergonomia: Ajuste de inclinação e altura para maior conforto.\n Outros: Perfeito para gamers e profissionais que buscam desempenho e imersão visual.'
,
  },// o 1 começa aqui
    {
    id: '61',
    name: 'Monitor Samsung Viewfinity, 27 Pol, IPS, QHD, 5ms, 100Hz',
    price: 'R$ 2.099,99',
    image: M1,
    info: 'Tipo: Monitor para trabalho e entretenimento com alta qualidade de imagem.\nTela: 27 polegadas, painel IPS, oferecendo cores precisas e bom ângulo de visão.\nResolução: QHD (2560x1440), garantindo imagens nítidas e detalhadas.\nTaxa de Atualização: 100Hz, proporcionando maior fluidez em vídeos e jogos casuais.\nTempo de Resposta: 5ms, adequado para reduzir borrões em movimentos rápidos.\nConexões: HDMI e DisplayPort, compatível com diversos dispositivos.\nDesign: Estrutura moderna e minimalista, com bordas finas para maior área de tela.\nOutros: Ideal para produtividade, edição de imagens e uso multimídia.'
,
  },
  {
    id: '62',
    name: 'Monitor Gamer Philips Evnia, 27 Pol, IPS, FHD, 0.5ms, 180Hz,',
    price: 'R$ 969,99',
    image: M2,
    info: 'Tipo: Monitor gamer focado em desempenho e fluidez.\nTela: 27 polegadas, painel IPS, oferecendo cores vivas e excelente ângulo de visão.\nResolução: Full HD (1920x1080), ideal para jogos competitivos com alta taxa de atualização.\nTaxa de Atualização: 180Hz, garantindo jogabilidade extremamente fluida.\nTempo de Resposta: 0.5ms, reduzindo ao máximo o atraso e rastros em movimentos rápidos.\nTecnologias: Compatível com G-Sync e FreeSync, eliminando quebras de imagem e stuttering.\nConexões: HDMI e DisplayPort, oferecendo ampla compatibilidade.\nDesign: Estrutura gamer moderna e agressiva, com bordas finas.\nOutros: Ideal para eSports e jogadores que buscam velocidade e desempenho competitivo.',
  },
  {
    id: '63',
    name: 'Monitor Gamer LG UltraGear, 32 Pol, OLED, UHD, 0.03ms, 480Hz',
    price: 'R$ 9.699,99',
    image: M3,
    info: 'Tipo: Monitor gamer premium para máxima performance e qualidade visual.\nTela: 32 polegadas, painel OLED, com cores vibrantes, contraste infinito e pretos profundos.\nResolução: UHD (3840x2160), garantindo imagens extremamente nítidas e detalhadas.\nTaxa de Atualização: 480Hz, ideal para jogos competitivos de altíssima fluidez.\nTempo de Resposta: 0.03ms, praticamente instantâneo, eliminando qualquer borrão em movimentos rápidos.\nTecnologias: Compatível com G-Sync e FreeSync, proporcionando gameplay sem tearing e stuttering.\nConexões: HDMI e DisplayPort, garantindo compatibilidade com PCs e consoles de última geração.\nDesign: Estrutura elegante e robusta da linha UltraGear, com bordas finas e iluminação gamer.\nOutros: Ideal para jogadores profissionais e entusiastas que buscam desempenho extremo e qualidade visual de ponta.',
  },
  {
    id: '64',
    name: 'Monitor Gamer TGT Altay TS5, 23.8 Pol, IPS, FHD, 1ms, 180Hz',
    price: 'R$ 599,99',
    image: M4,
    info: 'Tipo: Monitor gamer em pré-venda, ideal para alto desempenho em jogos competitivos.\nTela: 23.8 polegadas, painel IPS, oferecendo cores precisas e ótimo ângulo de visão.\nResolução: Full HD (1920x1080), com excelente nitidez para jogos e uso diário.\nTaxa de Atualização: 180Hz, garantindo jogabilidade fluida e responsiva.\nTempo de Resposta: 1ms, reduzindo borrões e atrasos em movimentos rápidos.\nConexões: HDMI e DisplayPort, compatível com diversas plataformas.\nDesign: Estrutura moderna e compacta, com bordas finas para maior imersão.\nOutros: Lançamento em pré-venda, indicado para jogadores que buscam custo-benefício com alto desempenho.',
  },
  {
    id: '65',
    name: 'Monitor Gamer Acer Nitro KG243Y, 23.8 Pol, IPS, FHD, 144Hz',
    price: 'R$ 679,99',
    image: M5,
    info: 'Tipo: Monitor gamer com ótimo custo-benefício para jogos competitivos.\nTela: 23.8 polegadas, painel IPS, oferecendo cores vivas e ângulos de visão amplos.\nResolução: Full HD (1920x1080), ideal para jogos e uso diário.\nTaxa de Atualização: 144Hz, garantindo maior fluidez e resposta nos games.\nTempo de Resposta: 1ms, reduzindo borrões e melhorando a precisão em movimentos rápidos.\nTecnologias: Adaptive Sync, eliminando quebras de imagem e stuttering.\nConexões: HDMI e DisplayPort, oferecendo ampla compatibilidade.\nDesign: Estrutura moderna da linha Nitro, com bordas finas e estilo gamer discreto.\nOutros: Excelente opção para quem busca desempenho competitivo sem gastar muito.',
  },
  {
    id: '66',
    name: ' Monitor Gamer Cepheus S49 NEO, 49 Pol, VA, Curvo, DQHD, 1ms, 144Hz',
    price: 'R$ 3.999,99',
    image: M6,
    info: 'Tipo: Monitor gamer ultrawide para imersão total em jogos e produtividade.\nTela: 49 polegadas, painel VA curvo, proporcionando maior imersão e contraste elevado.\nResolução: DQHD (5120x1440), garantindo imagens nítidas e detalhadas.\nTaxa de Atualização: 144Hz, oferecendo jogabilidade fluida e responsiva.\nTempo de Resposta: 1ms, reduzindo borrões em movimentos rápidos.\nConexões: HDMI e DisplayPort, compatível com PCs e consoles.\nDesign: Estrutura robusta e curva, com bordas finas para maior aproveitamento da tela.\nOutros: Ideal para gamers que buscam imersão, produtividade multitarefas e excelente experiência visual.',
  },
  {
    id: '67',
    name: 'Monitor Gamer Acer EK271 Ebi, 27 Pol, IPS, FHD, 1ms, 100Hz, FreeSync',
    price: 'R$ 739,99',
    image: M7,
    info: 'Tipo: Monitor gamer para desempenho equilibrado em jogos e uso diário.\nTela: 27 polegadas, painel IPS, oferecendo cores precisas e bons ângulos de visão.\nResolução: Full HD (1920x1080), garantindo imagens nítidas.\nTaxa de Atualização: 100Hz, proporcionando jogabilidade fluida.\nTempo de Resposta: 1ms, reduzindo borrões em movimentos rápidos.\nTecnologias: FreeSync, eliminando quebras de imagem e stuttering.\nConexões: HDMI e VGA, compatível com diversos dispositivos.\nDesign: Estrutura moderna e funcional, com bordas finas.\nOutros: Ideal para gamers casuais e produtividade diária.',
  },
  {
    id: '68',
    name: 'Monitor Gamer Asus ROG Strix XG27ACS, 27 Pol, IPS, QHD, 1ms, 180Hz',
    price: 'R$ 1.999,99',
    image: M8,
    info: 'Tipo: Monitor gamer premium para alta performance e fluidez em jogos.\nTela: 27 polegadas, painel IPS, oferecendo cores precisas e amplos ângulos de visão.\nResolução: QHD (2560x1440), garantindo imagens nítidas e detalhadas.\nTaxa de Atualização: 180Hz, proporcionando jogabilidade extremamente fluida.\nTempo de Resposta: 1ms, eliminando borrões em movimentos rápidos.\nTecnologias: Adaptive-Sync, prevenindo tearing e stuttering.\nConexões: HDMI e DisplayPort, compatível com PCs e consoles.\nDesign: Estrutura gamer robusta com bordas finas e estilo ROG Strix.\nOutros: Ideal para jogadores competitivos que buscam desempenho e qualidade visual de ponta.',
  },
  {
    id: '69',
    name: 'Monitor Gamer TGT Altay TS5, 27 Pol, IPS, FHD, 1ms, 180Hz',
    price: 'R$ 759,99',
    image: M9,
    info: 'Tipo: Monitor gamer para alto desempenho em jogos competitivos.\nTela: 27 polegadas, painel IPS, oferecendo cores precisas e ótimo ângulo de visão.\nResolução: Full HD (1920x1080), com excelente nitidez para jogos e uso diário.\nTaxa de Atualização: 180Hz, garantindo jogabilidade fluida e responsiva.\nTempo de Resposta: 1ms, reduzindo borrões e atrasos em movimentos rápidos.\nConexões: HDMI e DisplayPort, compatível com diversas plataformas.\nDesign: Estrutura moderna e elegante, com bordas finas para maior imersão.\nOutros: Indicado para jogadores que buscam alto desempenho e fluidez em games competitivos.',
  },
];



const products_a = [
  {
    id: '34',
    name: 'Headset Gamer Redragon Branco H888W 40mm BT',
    price: 'R$ 261,98',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/08/h888w-luce-branco-6950376726278-imagem-1-fundo-preto-700x700.webp',
    info: 'Áudio: Drivers de 40mm, som imersivo e graves equilibrados.\n Microfone: Integrado, ajustável e com boa captação de voz.\n Conforto: Espumas macias e arco ajustável, ideal para longas sessões.\n Conexão: Sem fio via Bluetooth, com opção de cabo USB.\n Bateria: Longa duração para horas de uso contínuo.\n Outros: Design moderno em branco, compatível com PCs, consoles e dispositivos móveis.'
,
  },
  {
    id: '15',
    name: 'Headset Fone C/mic Gamer Usb Vortex C3tech',
    price: 'R$ 344,17',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/05/headset-c3tech-vortex-imagem-1-fundo-preto-700x700.webp',
    info: 'Áudio: Drivers integrados para som claro e imersivo.\n Microfone: Embutido, ideal para comunicação em jogos.\n Conforto: Almofadas acolchoadas para uso prolongado.\n Conexão: USB, plug & play, compatível com PCs.\n Design: Estilo gamer, leve e resistente.\n Outros: Excelente opção custo-benefício para quem busca praticidade e conforto em jogos.'
,
  },
  {
    id: '11',
    name: 'Headset Gamer Mento PTO Redragon H270-RGB',
    price: 'R$ 320,99',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/05/headset-redragon-h270-rgb-mento-imagem-8-fundo-preto-700x700.webp',
    info: 'Áudio: Drivers de alta qualidade para som imersivo e graves profundos.\n Microfone: Flexível e destacável, com boa captação de voz.\n Conforto: Almofadas macias e arco ajustável, ideal para longas sessões de jogo.\n Conexão: Cabo USB com iluminação RGB integrada.\n Iluminação: RGB personalizável para combinar com seu setup.\n Outros: Design moderno e resistente, excelente para gamers que buscam estilo e desempenho.'
,
  },
    {
    id: '35',
    name: 'Headset Gamer Kalkan Ragnar Preto Sem Fio Bluetooth Rgb',
    price: 'R$ 269,99',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/05/headset-kalkan-klk00025-ragnar-rgb-preto-71-imagem-1-fundo-preto-700x700.webp',
    info: 'Áudio: Drivers de alta qualidade, som imersivo com graves equilibrados.\n Microfone: Flexível e destacável, ideal para comunicação em jogos.\n Conforto: Almofadas macias e arco ajustável, perfeito para longas sessões.\n Conexão: Sem fio via Bluetooth, com fácil pareamento.\n Iluminação: RGB personalizável, destacando o design gamer.\n Outros: Design moderno e resistente, ideal para gamers que buscam estilo, liberdade e desempenho.'
,
  },
    {
    id: '36',
    name: 'Headset Gamer Redragon Cragblade H541 Preto 53mm P3/P2 32ohm',
    price: 'R$ 186,99',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/09/h541-cragblade-preto-imagem-1-fundo-preto-700x700.webp',
    info: 'Áudio: Drivers de 53mm, oferecendo som potente e imersivo com graves profundos.\n Microfone: Destacável e flexível, com boa captação de voz.\n Conforto: Almofadas macias e arco ajustável para longas sessões.\n Conexão: Cabo P3/P2, compatível com PCs, notebooks e consoles.\n Impedância: 32Ω, ideal para som claro e detalhado.\n Outros: Design robusto e moderno, excelente para gamers que buscam qualidade e conforto.'
,
  },
    {
    id: '37',
    name: 'Headset Kalkan Modi Gamer Rgb 7.1 Usb Usb-c Pc Ps4 Ps5 Mobile',
    price: 'R$ 134,00',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/04/headset-kalkan-klk00024-modi-rgb-preto-71-imagem-1-fundo-preto-700x700.webp',
    info: 'Áudio: Som surround 7.1, imersivo com graves profundos e claros.\n Microfone: Flexível e destacável, com ótima captação de voz.\n Conforto: Almofadas macias e arco ajustável, ideal para longas sessões.\n Conexão: USB e USB-C, compatível com PC, PS4, PS5 e dispositivos móveis.\n Iluminação: RGB personalizável, destacando o visual gamer.\n Outros: Design moderno e resistente, perfeito para gamers que buscam desempenho, versatilidade e estilo.'
,
  },
    {
    id: '38',
    name: 'Headset Redragon Nomen Pro H838-PRO RGB Gamer 7.1 Sem Fio BT',
    price: 'R$ 391,99',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/07/headset-redragon-h838-nomen-pro-preto-imagem-1-fundo-preto-700x700.webp',
    info: 'Áudio: Drivers de alta qualidade com som surround 7.1, proporcionando imersão total.\n Microfone: Flexível e destacável, com excelente captação de voz.\n Conforto: Almofadas macias e arco ajustável, ideal para longas sessões de jogo.\n Conexão: Sem fio via Bluetooth, com alcance estável e confiável.\n Iluminação: RGB personalizável, compatível com setups gamers.\n Outros: Design moderno e resistente, perfeito para quem busca liberdade, estilo e desempenho.'
,
  },
    {
    id: '39',
    name: 'Headset Gamer Redragon Minos Lunar White 7.1 Usb',
    price: 'R$ 116,93',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/02/headset-redragon-h210w-minos-lunar-white-imagem-1-fundo-preto-700x700.webp',
    info: 'Áudio: Drivers de alta qualidade com som surround 7.1, oferecendo graves profundos e áudio imersivo.\n Microfone: Flexível e destacável, com ótima captação de voz.\n Conforto: Almofadas macias e arco ajustável, ideal para longas sessões.\n Conexão: USB, compatível com PCs e notebooks.\n Iluminação: RGB personalizável, combinando com seu setup gamer.\n Outros: Design moderno em branco, resistente e estiloso, ideal para gamers que buscam desempenho e conforto.'
,
  },
    {
    id: '40',
    name: 'Headset Redragon Skuld PRO Gamer Preto Sem Fio BLUETOOTH USB',
    price: 'R$ 305,95',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/05/headset-redragon-h878bg-skuld-pro-imagem-1-fundo-preto-700x700.webp',
    info: 'Áudio: Drivers de alta qualidade com som imersivo e graves equilibrados.\n Microfone: Flexível e destacável, com excelente captação de voz.\n Conforto: Almofadas macias e arco ajustável, ideal para longas sessões de uso.\n Conexão: Sem fio via Bluetooth ou cabo USB, compatível com PCs e consoles.\n Iluminação: RGB personalizável, destacando o design gamer.\n Outros: Design moderno, resistente e estiloso, perfeito para gamers que buscam liberdade e desempenho.'
,
  },
    {
    id: '41',
    name: 'Headset Kalkan Magni 7.1 Gamer RGB Usb Usb-c Pc Ps4 Ps5 Switch Mobile',
    price: 'R$ 134,00',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/04/headset-kalkan-klk00023-magni-rgb-preto-71-imagem-1-fundo-preto-700x700.webp',
    info: 'Áudio: Som surround 7.1, imersivo com graves potentes e áudio detalhado.\n Microfone: Flexível e destacável, com ótima captação de voz.\n Conforto: Almofadas macias e arco ajustável, ideal para longas sessões.\n Conexão: USB e USB-C, compatível com PC, PS4, PS5, Switch e dispositivos móveis.\n Iluminação: RGB personalizável, destacando o visual gamer.\n Outros: Design moderno e resistente, perfeito para gamers que buscam versatilidade, desempenho e estilo.'
,
  },
];

export function Perifericos() {
  const navigation = useNavigation();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  // Refs e estados separados para cada FlatList
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const flatListRefX = useRef(null);
  const [currentIndexX, setCurrentIndexX] = useState(0);

  const flatListRefY = useRef(null);
  const [currentIndexY, setCurrentIndexY] = useState(0);

  const flatListRefZ = useRef(null);
  const [currentIndexZ, setCurrentIndexZ] = useState(0);

  const flatListRefA = useRef(null);
  const [currentIndexA, setCurrentIndexA] = useState(0);

  // Funções de rolagem separadas para cada FlatList
  const scrollToIndex = (listRef, newIndex, setIndex, list) => {
    const safeIndex = Math.max(0, Math.min(newIndex, list.length - 1));
    listRef.current.scrollToIndex({ index: safeIndex, animated: true });
    setIndex(safeIndex);
  };

  const navitations = (item) => {
    navigation.navigate('Compra', { produto: item });
  };

  const handleToggleFavorite = (item) => {
    if (isFavorite(item.id)) {
      removeFavorite(item.id);
    } else {
      addFavorite(item);
    }
  };

  const renderItem = ({ item }) => {
    const isFav = isFavorite(item.id);
    const heartIconName = isFav ? 'heart' : 'heart-outline';
    const heartIconColor = isFav ? '#900C3F' : '#6b21a8';

 let imageSource = null;
  if (item.image) {
    imageSource =
      typeof item.image === 'string' && item.image.startsWith('http')
        ? { uri: item.image } // externa
        : item.image;         // local
  }
  
    return (
      <View style={styles.card}>
        <Image source={ item.image } style={styles.image} />
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>{item.price}</Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.comprar}
            onPress={() => navitations(item)}>
            <Text style={styles.btn}>Comprar</Text>
            <Icon
              name="shopping-cart"
              size={20}
              color="white"
              style={styles.icon}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.heartButton}
            onPress={() => handleToggleFavorite(item)}>
            <Ionicons name={heartIconName} size={26} color={heartIconColor} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView>
        <View style={styles.drop}>
          <Header />
        </View>
        <Text style={styles.title}>Perifericos</Text>

        {/* --- Carrossel de Recomendados --- */}
        <Text style={styles.subtitle}>Recomendados</Text>
        <View style={styles.carouselWrapper}>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRef, currentIndex - 1, setCurrentIndex, products)}>
            <Text style={styles.arrowText}>{'<'}</Text>
          </TouchableOpacity>
          <FlatList
            ref={flatListRef}
            data={products}
            renderItem={renderItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.flatListContainer}
          />
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRef, currentIndex + 1, setCurrentIndex, products)}>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
        </View>

        {/* --- Carrossel de Mouse e Mouse pad --- */}
        <Text style={styles.subtitle}>Mouse e Mouse pad</Text>
        <View style={styles.carouselWrapper}>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefX, currentIndexX - 1, setCurrentIndexX, products_x)}>
            <Text style={styles.arrowText}>{'<'}</Text>
          </TouchableOpacity>
          <FlatList
            ref={flatListRefX}
            data={products_x}
            renderItem={renderItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.flatListContainer}
          />
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefX, currentIndexX + 1, setCurrentIndexX, products_x)}>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
        </View>

        {/* --- Carrossel de Teclado --- */}
        <Text style={styles.subtitle}>Teclado</Text>
        <View style={styles.carouselWrapper}>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefY, currentIndexY - 1, setCurrentIndexY, products_y)}>
            <Text style={styles.arrowText}>{'<'}</Text>
          </TouchableOpacity>
          <FlatList
            ref={flatListRefY}
            data={products_y}
            renderItem={renderItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.flatListContainer}
          />
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefY, currentIndexY + 1, setCurrentIndexY, products_y)}>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
        </View>

        {/* --- Carrossel de Monitores --- */}
        <Text style={styles.subtitle}>Monitores</Text>
        <View style={styles.carouselWrapper}>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefZ, currentIndexZ - 1, setCurrentIndexZ, products_z)}>
            <Text style={styles.arrowText}>{'<'}</Text>
          </TouchableOpacity>
          <FlatList
            ref={flatListRefZ}
            data={products_z}
            renderItem={renderItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.flatListContainer}
          />
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefZ, currentIndexZ + 1, setCurrentIndexZ, products_z)}>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
        </View>

        {/* --- Carrossel de Headset --- */}
        <Text style={styles.subtitle}>Headset</Text>
        <View style={styles.carouselWrapper}>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefA, currentIndexA - 1, setCurrentIndexA, products_a)}>
            <Text style={styles.arrowText}>{'<'}</Text>
          </TouchableOpacity>
          <FlatList
            ref={flatListRefA}
            data={products_a}
            renderItem={renderItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.flatListContainer}
          />
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefA, currentIndexA + 1, setCurrentIndexA, products_a)}>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.fundo}>
          <Footer />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'black',
  },
  drop: {
    zIndex: 999,
  },
    fundo: {
    paddingTop: 50,
  },
  subtitle: {
    color: 'white',
    fontSize: 20,
    marginHorizontal: 21,
    padding: 20,
    margin:30,
    marginLeft:100,
     textAlign: 'center',
    fontWeight: 'bold',
    backgroundColor:'#6b2f69',
    borderRadius:20,
    width:200,
  },
  carouselWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: '7%',
  },
  arrowButton: {
    width: 30,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
    borderRadius: 10,
  },
  arrowText: {
    color: 'white',
    fontSize: 28,
  },
  flatListContainer: {
    paddingHorizontal: 10,
  },
  card: {
    backgroundColor: 'black',
    borderRadius: 10,
    padding: 2,
    marginHorizontal: 10,
    marginVertical: 10,
    width: screenWidth * 0.4,
    maxWidth: 200,
    height: 380,
    alignItems: 'center',
    justifyContent: 'flex-start',
    borderColor: 'purple',
    borderWidth: 3,
  },
  image: {
    height: 180,
    width: '100%',
    resizeMode: 'contain',
    borderRadius: 8,
  },
  name: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
  },
  price: {
    fontSize: 20,
    color: 'white',
    backgroundColor: 'rgba(128, 0, 128, 0.8)',
    marginTop: 13,
    borderRadius: 20,
    padding: 5,
    marginBottom: 5,
    borderWidth: 2,
    textAlign: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
    marginBottom: 10,
    width: '100%',
    paddingHorizontal: 10,
  },
  comprar: {
    paddingHorizontal: 15,
    backgroundColor: 'purple',
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    flex: 1,
    marginRight: 10,
  },
  heartButton: {
    padding: 0,
    margin: 0,
  },
  btn: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  icon: {
    position: 'relative',
    marginLeft: 5,
    right: 0,
    top: 0,
  },
title: {
  backgroundColor: 'purple',
  fontSize: 26,
  color: 'white',
  fontWeight: 'bold',
  textAlign: 'center',
  paddingVertical: 10,
  borderRadius: 12,
  width: '90%',
  alignSelf: 'center',
  marginVertical: 10,
},
});