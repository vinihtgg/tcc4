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
import Pm1 from '../../assets/Pm/Pm1.webp';
import Pm2 from '../../assets/Pm/Pm2.webp';
import Pm3 from '../../assets/Pm/Pm3.webp';
import Pm4 from '../../assets/Pm/Pm4.webp';
import Pm5 from '../../assets/Pm/Pm5.webp';
import Pm6 from '../../assets/Pm/Pm6.webp';

import Gb1 from '../../assets/Gb/Gb1.webp';
import Gb2 from '../../assets/Gb/Gb2.webp';
import Gb3 from '../../assets/Gb/Gb3.webp';
import Gb4 from '../../assets/Gb/Gb4.webp';
import Gb5 from '../../assets/Gb/Gb5.webp';

import Pv1 from '../../assets/Pv/Pv1.webp';
import Pv2 from '../../assets/Pv/Pv2.webp';
import Pv3 from '../../assets/Pv/Pv3.webp';
import Pv4 from '../../assets/Pv/Pv4.webp';
import Pv5 from '../../assets/Pv/Pv5.webp';
import Pv6 from '../../assets/Pv/Pv6.webp';
import Pv7 from '../../assets/Pv/Pv7.webp';
import Pv8 from '../../assets/Pv/Pv8.webp';

import C1 from '../../assets/Cpu/C1.webp';
import C2 from '../../assets/Cpu/C2.webp';
import C3 from '../../assets/Cpu/C3.webp';
import C4 from '../../assets/Cpu/C4.webp';
import C5 from '../../assets/Cpu/C5.webp';
import C6 from '../../assets/Cpu/C6.webp';
import C7 from '../../assets/Cpu/C7.webp';
import C8 from '../../assets/Cpu/C8.webp';
import C9 from '../../assets/Cpu/C9.webp';

const screenWidth = Dimensions.get('window').width;

const products = [
{
    id: '72',
    name: 'PLACA MAE BIOSTAR B650MT SOCKET AMD AM5 VR 6.0',
    price: 'R$ 729,90',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/04/1-13-430x275.png.webp',
    info: 'Tipo: Placa-mãe Micro-ATX (mATX) para processadores AMD Ryzen série 7000/8000/9000.\nSocket: AM5, compatível com futuros processadores AMD Ryzen com atualização de BIOS.\nMemória: 2 slots DDR5, suportando até 128GB.\nVídeo: Saídas HDMI 4K2K e DisplayPort 1.2.\nArmazenamento: 1x M.2 PCIe 4.0 x4 e 4x SATA III 6 Gb/s.\nUSB: 4x USB 3.2 Gen1, 2x USB 2.0, 1x USB 3.2 Gen2 Type-C.\nÁudio: Codec Realtek HD de 8 canais.\nRede: 1x RJ-45 LAN Gigabit.\nExpansão: 1x PCIe 4.0 x16, 1x PCIe 3.0 x1.\nOutros: Suporte a RAID 0, 1, 10; tecnologia EXPO para overclock de memória; ideal para setups gamers e entusiastas que buscam desempenho e futuro upgrade.'
  },
 {
    id: '79',
    name: 'Placa Mae Asus ROG Strix B850-E, Socket AMD AM5, ATX, Chipset AMD B850',
    price: 'R$ 3.399,99',
    image: Pm6,
    info: 'Tipo: Placa-mãe ATX para processadores AMD Ryzen série 7000/8000/9000.\nSocket: AM5, compatível com CPUs Ryzen futuros com atualização de BIOS.\nMemória: 4 slots DDR5, suportando até 128GB. \n Vídeo: Saídas HDMI e DisplayPort.\nArmazenamento: 2x M.2 PCIe e 4x SATA III.\nUSB: Diversas portas USB 3.2 Gen1, Gen2 e Type-C.\nÁudio: Codec Realtek HD de 8 canais.\nRede: 1x RJ-45 LAN Gigabit, Wi-Fi integrado.\nExpansão: PCIe 4.0 x16 e outros slots para upgrade.\nOutros: Ideal para PCs gamer de alto desempenho, com conectividade e expansão avançada.',
  },
  {
    id: '84',
    name: 'Processador AMD Ryzen 7 9800X3D, 4.7GHz (5.2GHz Turbo)',
    price: 'R$ 2.899,99',
    image: C5,
    info: 'Desempenho: 8 núcleos e 16 threads, projetado para máxima performance em jogos e multitarefa.\nFrequência: Base de 4.7GHz com turbo que alcança até 5.2GHz.\nCache: 104MB com tecnologia 3D V-Cache, garantindo altíssima eficiência em games e aplicações pesadas.\nCompatibilidade: Soquete AM5, suportando as plataformas mais recentes da AMD.\nOutros: Indicado para gamers entusiastas e criadores de conteúdo que buscam o melhor desempenho possível.'
  },
  {
    id: '91',
    name: 'Placa de Video PowerColor Radeon RX 9070 Reaper, 16GB',
    price: 'R$ 4.389,99',
    image: Pv1,
    info: 'Desempenho: GPU potente com 16GB de memória GDDR6, ideal para jogos em alta resolução e tarefas pesadas.\nFrequência: Alta taxa de clock para ótimo desempenho em gráficos e renderização.\nConectividade: Interface de 256-bit, garantindo rápida comunicação com a memória.\nCompatibilidade: Suporte às tecnologias mais recentes da AMD, incluindo DirectX 12 Ultimate.\nOutros: Ideal para gamers e criadores de conteúdo que buscam performance máxima em 1440p e 4K.'
  },
  {
    id: '100',
    name: 'Memória DDR4 Redragon Rage 8GB 3200MHz CL16 Vermelho',
    price: 'R$ 134,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/09/memoria-ddr4-redragon-rage-3200mhz-vermelha-imagem-1-fundo-preto-700x700.webp',
    info: 'Tipo: Memória DDR4 de 8GB.\nFrequência: 3200MHz, com latência CL16 para maior eficiência.\nDesign: Heatsink em vermelho, estilo gamer robusto.\nCompatibilidade: Suporte a diversas placas-mãe DDR4.\nDesempenho: Ótima performance para jogos e multitarefas.\nOutros: Combina velocidade, estabilidade e visual marcante.'
  },
  {
    id: '112',
    name: 'Ssd-m2-pcle 4.0 Blaze Redragon 1tb',
    price: 'R$ 517,60',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/02/gd-703-ssd-m2-blaze-redragon-512gb-imagem-4-fundo-preto-430x430.webp',
    info: 'Tipo: SSD M.2 NVMe PCIe 4.0 com capacidade de 1TB.\nVelocidade: Altíssima velocidade de leitura e escrita, ideal para jogos e aplicações pesadas.\nDesign: Compacto e robusto, padrão M.2 2280.\nCompatibilidade: Suporte a placas-mãe com slot M.2 PCIe 4.0.\nDesempenho: Excelente para reduzir tempos de carregamento e aumentar a performance geral do sistema.\nOutros: SSD confiável e durável, oferecendo alto desempenho para setups gamers e profissionais.'
  },
  {
    id: '117',
    name: 'FONTE BE QUIET SYSTEM POWER 10 U 750 WATTS 80 PLUS BRONZE',
    price: 'R$ 570,90',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/08/bequiet_2_1200x1200-700x700.webp',
    info: 'Potência: 750W, ideal para PCs gamers e estações de trabalho.\nCertificação: 80 Plus Bronze, garantindo eficiência energética e menor desperdício de energia.\nConectores: Compatível com placas-mãe ATX e diversos periféricos.\nDesign: Preto, robusto e silencioso, com ventilador eficiente.\nModularidade: Não modular, cabos integrados para fácil instalação.\nOutros: Fonte confiável e durável, oferecendo estabilidade e segurança para sistemas de alto desempenho.'
  },
  {
    id: '109',
    name: 'SSD 2.5” Macrovip Premium 240GB SATA III Preto e Verde',
    price: 'R$ 143,39',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/08/ssd-240gb-macrovip-imagem-1-fundo-preto-700x700.webp',
    info: 'Tipo: SSD SATA III 2.5”, capacidade de 240GB.\nVelocidade: Leitura e escrita rápidas, ideal para sistemas operacionais e programas.\nDesign: Preto com detalhes verdes, compacto e resistente.\nCompatibilidade: Suporte a PCs, notebooks e dispositivos com entrada SATA III.\nDesempenho: Melhora o tempo de boot, carregamento de jogos e aplicações.\nOutros: SSD confiável e durável, excelente custo-benefício para quem busca desempenho e estabilidade.'
  },
 {
    id: '75',
    name: 'Placa Mae Onda B550SD4, DDR4, Socket AMD AM4, ATX, Chipset AMD B550',
    price: 'R$ 779,99',
    image: Pm2,
    info: 'Tipo: Placa-mãe ATX para processadores AMD Ryzen.\nSocket: AM4, compatível com CPUs Ryzen 1ª, 2ª e 3ª geração.\nMemória: 4 slots DDR4, suportando até 128GB.\nVídeo: Saídas HDMI e DisplayPort.\nArmazenamento: 1x M.2 PCIe e 4x SATA III.\nUSB: Diversas portas USB 3.2 Gen1 e USB 2.0.\nÁudio: Codec Realtek HD de 8 canais.\nRede: 1x RJ-45 LAN Gigabit.\nExpansão: PCIe x16 e outros slots para upgrade.\nOutros: Ideal para PCs gamer e de alto desempenho com suporte a múltiplas GPUs.',
  },
];

const products_x = [
    {
    id: '70',
    name: 'Placa Mae Gigabyte A520m K V2 AM4 2xDDR4 Hdmi D-sub m.2 USB 3.2',
    price: 'R$ 539,90',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/06/9a112f58be8d7483b3fed468d2b186d7-1-700x700.png.webp',
    info: 'Tipo: Placa-mãe Micro-ATX (mATX) para processadores AMD Ryzen.\nSocket: AM4, compatível com Ryzen 3ª, 4ª e 5ª geração.\nMemória: 2 slots DDR4, suportando até 64GB.\nVídeo: Saídas HDMI e D-Sub (VGA) para múltiplos monitores.\nArmazenamento: 1x M.2 PCIe Gen3 x4 e 4x SATA III 6 Gb/s.\nUSB: 4x USB 3.2 Gen1 (traseiro), 2x USB 3.2 Gen1 (internos) e 6x USB 2.0.\nÁudio: Codec HD 8 canais com capacitores de alta qualidade.\nRede: 1x RJ-45 LAN Gigabit.\nExpansão: PCIe 3.0 x16 e outros slots para upgrade.\nOutros: Suporte a Smart Fan 5, ideal para setups básicos e gamers iniciantes.',
  },
  {
    id: '71',
    name: 'Placa Mãe Biostar B450MX-S AMD AM4 VR 6.0',
    price: 'R$ 566,10',
    image: 'https://levelupshop.com.br/wp-content/uploads/2017/06/3-430x337.png.webp',
    info: 'Tipo: Placa-mãe Micro-ATX (mATX) para processadores AMD Ryzen.\nSocket: AM4, compatível com Ryzen 1ª, 2ª e 3ª geração.\nMemória: 4 slots DDR4, suportando até 128GB.\nVídeo: Saídas HDMI, DVI-D e VGA para múltiplos monitores.\nArmazenamento: 1x M.2 PCIe Gen3 x4 e 4x SATA III 6 Gb/s.\nUSB: Diversas portas USB 3.2 Gen1 e USB 2.0, internas e traseiras.\nÁudio: Codec Realtek ALC887 de 8 canais.\nRede: 1x RJ-45 LAN Gigabit.\nExpansão: 1x PCIe 3.0 x16, 1x PCIe 2.0 x16 (x4) e 1x PCIe 2.0 x1, com suporte a AMD CrossFire 2 vias.\nOutros: Suporte a RAID 0,1,10 e XMP, ideal para setups básicos e gamers iniciantes.',
  },
  {
    id: '72',
    name: 'PLACA MAE BIOSTAR B650MT SOCKET AMD AM5 VR 6.0',
    price: 'R$ 729,90',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/04/1-13-430x275.png.webp',
    info: 'Tipo: Placa-mãe Micro-ATX (mATX) para processadores AMD Ryzen série 7000/8000/9000.\nSocket: AM5, compatível com futuros processadores AMD Ryzen com atualização de BIOS.\nMemória: 2 slots DDR5, suportando até 128GB.\nVídeo: Saídas HDMI 4K2K e DisplayPort 1.2.\nArmazenamento: 1x M.2 PCIe 4.0 x4 e 4x SATA III 6 Gb/s.\nUSB: 4x USB 3.2 Gen1, 2x USB 2.0, 1x USB 3.2 Gen2 Type-C.\nÁudio: Codec Realtek HD de 8 canais.\nRede: 1x RJ-45 LAN Gigabit.\nExpansão: 1x PCIe 4.0 x16, 1x PCIe 3.0 x1.\nOutros: Suporte a RAID 0,1,10; tecnologia EXPO para overclock de memória; ideal para setups gamers e entusiastas.',
  },
  {
    id: '73',
    name: 'Placa Mae Biostar H610mh Lga1700 Ver 6.1',
    price: 'R$ 566,90',
    image: 'https://levelupshop.com.br/wp-content/uploads/2025/02/bH610MH_VER6_EhUj-430x287.png.webp',
    info: 'Tipo: Placa-mãe Micro-ATX (mATX) para processadores Intel Core de 12ª, 13ª e 14ª geração.\nSocket: LGA1700, compatível com CPUs Intel Core i9, i7, i5, i3, Pentium e Celeron.\nMemória: 2 slots DDR4, suportando até 64GB.\nVídeo: Saída HDMI 4K2K.\nArmazenamento: 1x M.2 PCIe 3.0 e 4x SATA III.\nUSB: Diversas portas USB 3.2 Gen1 e USB 2.0, internas e traseiras.\nÁudio: Codec Realtek HD de 8 canais.\nRede: 1x RJ-45 LAN Gigabit.\nExpansão: 1x PCIe 4.0 x16, 1x PCIe 3.0 x1.\nOutros: Suporte a RAID 0,1,10; tecnologia EXPO para overclock de memória; ideal para setups gamers e entusiastas.',
  },
  {
    id: '74',
    name: 'Placa Mae Jginyue B760M-VDH, DDR4, LGA1700, M-ATX, Chipset Intel B760',
    price: 'R$ 849,99',
    image: Pm1,
    info: 'Tipo: Placa-mãe Micro-ATX (mATX) para processadores Intel Core de 12ª, 13ª e 14ª geração.\nSocket: LGA1700, compatível com CPUs Intel Core i9, i7, i5, i3, Pentium e Celeron.\nMemória: 2 slots DDR4, suportando até 64GB.\nVídeo: Saída HDMI.\nArmazenamento: 1x M.2 PCIe e 4x SATA III.\nUSB: Diversas portas USB 3.2 Gen1 e USB 2.0, internas e traseiras.\nÁudio: Codec Realtek HD de 8 canais.\nRede: 1x RJ-45 LAN Gigabit.\nExpansão: PCIe 4.0 x16, 1x PCIe 3.0 x1.\nOutros: Ideal para PCs de desempenho intermediário e setups gamer compactos.',
  },
  {
    id: '75',
    name: 'Placa Mae Onda B550SD4, DDR4, Socket AMD AM4, ATX, Chipset AMD B550',
    price: 'R$ 779,99',
    image: Pm2,
    info: 'Tipo: Placa-mãe ATX para processadores AMD Ryzen.\nSocket: AM4, compatível com CPUs Ryzen 1ª, 2ª e 3ª geração.\nMemória: 4 slots DDR4, suportando até 128GB.\nVídeo: Saídas HDMI e DisplayPort.\nArmazenamento: 1x M.2 PCIe e 4x SATA III.\nUSB: Diversas portas USB 3.2 Gen1 e USB 2.0.\nÁudio: Codec Realtek HD de 8 canais.\nRede: 1x RJ-45 LAN Gigabit.\nExpansão: PCIe x16 e outros slots para upgrade.\nOutros: Ideal para PCs gamer e de alto desempenho com suporte a múltiplas GPUs.',
  },
  {
    id: '76',
    name: 'Placa Mae MSI Pro , DDR5, Socket AMD AM5, M-ATX, Chipset AMD B850',
    price: 'R$ 1.799,99',
    image: Pm3,
    info: 'Tipo: Placa-mãe Micro-ATX (mATX) para processadores AMD Ryzen série 7000/8000/9000.\nSocket: AM5, compatível com CPUs Ryzen futuros com atualização de BIOS.\nMemória: 2 slots DDR5, suportando até 128GB.\nVídeo: Saídas HDMI e DisplayPort.\nArmazenamento: 1x M.2 PCIe e 4x SATA III.\nUSB: Diversas portas USB 3.2 Gen1, Gen2 e Type-C.\nÁudio: Codec Realtek HD de 8 canais.\nRede: 1x RJ-45 LAN Gigabit, Wi-Fi integrado.\nExpansão: PCIe 4.0 x16 e outros slots para upgrade.\nOutros: Ideal para PCs gamer e de alto desempenho, com conectividade e expansão completa.',
  },
  {
    id: '77',
    name: 'Placa Mae B550M Aorus Elite, DDR4, Socket AMD AM4, Chipset AMD B550',
    price: 'R$ 788,99',
    image: Pm4,
    info: 'Tipo: Placa-mãe Micro-ATX (mATX) para processadores AMD Ryzen.\nSocket: AM4, compatível com CPUs Ryzen 3ª, 4ª e 5ª geração.\nMemória: 4 slots DDR4, suportando até 128GB.\nVídeo: Saídas HDMI e DisplayPort.\nArmazenamento: 1x M.2 PCIe e 4x SATA III.\nUSB: Diversas portas USB 3.2 Gen1 e USB 2.0.\nÁudio: Codec Realtek HD de 8 canais.\nRede: 1x RJ-45 LAN Gigabit.\nExpansão: PCIe 4.0 x16 e outros slots para upgrade.\nOutros: Ideal para PCs gamer e de alto desempenho, suporte a múltiplas GPUs e expansão de periféricos.',
  },
  {
    id: '78',
    name: 'Placa Mae Gigabyte B860M K, DDR5, LGA1851, M-ATX, Chipset Intel B860',
    price: 'R$ 939,99',
    image: Pm5,
    info: 'Tipo: Placa-mãe Micro-ATX (mATX) para processadores Intel Core.\nSocket: LGA1851, compatível com CPUs Intel Core de última geração.\nMemória: 4 slots DDR5, suportando até 128GB.\nVídeo: Saídas HDMI e DisplayPort.\nArmazenamento: 1x M.2 PCIe e 4x SATA III.\nUSB: Diversas portas USB 3.2 Gen1 e USB 2.0.\nÁudio: Codec Realtek HD de 8 canais.\nRede: 1x RJ-45 LAN Gigabit.\nExpansão: PCIe 4.0 x16 e outros slots para upgrade.\nOutros: Ideal para PCs gamer e de alto desempenho, suporte a múltiplos periféricos.',
  },
  {
    id: '79',
    name: 'Placa Mae Asus ROG Strix B850-E, Socket AMD AM5, ATX, Chipset AMD B850',
    price: 'R$ 3.399,99',
    image: Pm6,
    info: 'Tipo: Placa-mãe ATX para processadores AMD Ryzen série 7000/8000/9000.\nSocket: AM5, compatível com CPUs Ryzen futuros com atualização de BIOS.\nMemória: 4 slots DDR5, suportando até 128GB. \n Vídeo: Saídas HDMI e DisplayPort.\nArmazenamento: 2x M.2 PCIe e 4x SATA III.\nUSB: Diversas portas USB 3.2 Gen1, Gen2 e Type-C.\nÁudio: Codec Realtek HD de 8 canais.\nRede: 1x RJ-45 LAN Gigabit, Wi-Fi integrado.\nExpansão: PCIe 4.0 x16 e outros slots para upgrade.\nOutros: Ideal para PCs gamer de alto desempenho, com conectividade e expansão avançada.',
  },
];

const products_y = [
  {
    id: '80',
    name: 'Processador Intel Core Ultra 9 285,, 2.5GHz (5.6GHz Turbo)',
    price: 'R$ 3.999,99',
    image: C1,
    info: 'Desempenho: 24 núcleos e 24 threads, ideal para multitarefas pesadas e jogos de última geração.\n Frequência: Base de 2.5GHz com turbo que alcança até 5.6GHz.\n Cache: 36MB, garantindo maior agilidade no processamento de dados.\n Compatibilidade: Soquete LGA1851, compatível com as novas placas-mãe Intel.\n Outros: Indicado para usuários exigentes, que buscam alta performance em edição, criação de conteúdo e games.',
  },
  {
    id: '81',
    name: 'Processador AMD Ryzen 7 8700G, 4.2GHz (5.1GHz Turbo)',
    price: 'R$ 1.699,99',
    image: C2,
    info: 'Desempenho: 8 núcleos e 16 threads, excelente para multitarefa e jogos modernos.\n Frequência: Base de 4.2GHz com turbo que chega a 5.1GHz.\n Cache: 24MB, garantindo boa agilidade na execução de processos.\n Compatibilidade: Soquete AM5, suportando as plataformas mais recentes da AMD.\n Outros: Conta com gráficos integrados poderosos (Radeon 780M), ideal para quem busca alto desempenho sem necessidade imediata de placa de vídeo dedicada.',
  },
  {
    id: '82',
    name: 'Processador Intel Core Ultra 5 245KF, 4.2GHz (5.2GHz Turbo)',
    price: 'R$ 1.659,99',
    image: C3,
    info: 'Desempenho: 14 núcleos e 14 threads, oferecendo boa performance em jogos e aplicações multitarefa.\n Frequência: Base de 4.2GHz com turbo de até 5.2GHz.\n Cache: 24MB, garantindo velocidade no acesso a dados e processos.\n Compatibilidade: Soquete LGA1851, indicado para as novas gerações de placas-mãe Intel.\n Outros: Versão “KF”, sem gráficos integrados, ideal para uso com placa de vídeo dedicada e setups focados em custo-benefício.',
  },
  {
    id: '83',
    name: 'Processador Intel Core I3-13100F,3.4GHz (4.5GHz Turbo)',
    price: 'R$ 589,99',
    image: C4,
    info: 'Desempenho: 4 núcleos e 8 threads, bom para tarefas do dia a dia e jogos leves.\n Frequência: Base de 3.4GHz com turbo que chega a 4.5GHz.\n Cache: 12MB, oferecendo boa resposta em aplicações comuns.\n Compatibilidade: Soquete LGA1700, compatível com placas-mãe das séries 600 e 700.\n Outros: Versão “F”, sem gráficos integrados, ideal para quem já possui ou pretende usar uma placa de vídeo dedicada.',
  },
  {
    id: '84',
    name: 'Processador AMD Ryzen 7 9800X3D, 4.7GHz (5.2GHz Turbo)',
    price: 'R$ 2.899,99',
    image: C5,
    info: 'Desempenho: 8 núcleos e 16 threads, projetado para máxima performance em jogos e multitarefa.\n Frequência: Base de 4.7GHz com turbo que alcança até 5.2GHz.\n Cache: 104MB com tecnologia 3D V-Cache, garantindo altíssima eficiência em games e aplicações pesadas.\n Compatibilidade: Soquete AM5, suportando as plataformas mais recentes da AMD.\n Outros: Indicado para gamers entusiastas e criadores de conteúdo que buscam o melhor desempenho possível.',
  },
  {
    id: '85',
    name: 'Processador AMD Ryzen 5 5500,3.6GHz (4.2GHz Turbo)',
    price: 'R$ 489,99',
    image: C6,
    info: 'Desempenho: 6 núcleos e 12 threads, ótimo para jogos e multitarefas do dia a dia.\n Frequência: Base de 3.6GHz com turbo que chega a 4.2GHz.\n Cache: 19MB, garantindo bom equilíbrio entre velocidade e eficiência.\n Compatibilidade: Soquete AM4, compatível com uma ampla variedade de placas-mãe.\n Outros: Excelente custo-benefício, indicado para quem busca montar um PC gamer acessível e eficiente.',
  },
  {
    id: '86',
    name: 'Processador AMD Ryzen 9 9900X,4.4GHz (5.6GHz Turbo)',
    price: 'R$ 2.499,99',
    image: C7,
    info: 'Desempenho: 12 núcleos e 24 threads, excelente para jogos de alto nível e multitarefas pesadas.\n Frequência: Base de 4.4GHz com turbo de até 5.6GHz.\n Cache: 76MB, oferecendo ótima velocidade no processamento de dados.\n Compatibilidade: Soquete AM5, suportando as mais novas placas-mãe da AMD.\n Outros: Indicado para entusiastas e criadores de conteúdo que precisam de alto desempenho e eficiência.',
  },
  {
    id: '87',
    name: 'Processador Intel Core i5-10400, 2.9Ghz (4.3Ghz Turbo)',
    price: 'R$ 859,99',
    image: C8,
    info: 'Desempenho: 6 núcleos e 12 threads, oferecendo boa performance em multitarefas e jogos.\n Frequência: Base de 2.9GHz com turbo de até 4.3GHz.\n Cache: 12MB, garantindo agilidade no processamento de dados.\n Compatibilidade: Soquete LGA1200, compatível com placas-mãe das séries 400 e 500 da Intel.\n Outros: Ótima opção de custo-benefício para quem busca montar um PC gamer intermediário ou para uso diário avançado.',
  },
  {
    id: '88',
    name: 'Processador Intel Core i9-12900K, 3.2GHz (5.2GHz Turbo)',
    price: 'R$ 1.999,99',
    image: C9,
    info: 'Desempenho: 16 núcleos híbridos e 24 threads, garantindo excelente performance em jogos e tarefas profissionais.\n Frequência: Base de 3.2GHz com turbo de até 5.2GHz.\n Cache: 30MB, oferecendo alta velocidade no processamento de dados.\n Compatibilidade: Soquete LGA1700, suportando placas-mãe das séries 600 e 700 da Intel.\n Outros: Versão “K”, desbloqueada para overclock, ideal para entusiastas que buscam o máximo desempenho.',
  },
];

const products_z = [
  {
    id: '89',
    name: 'Placa De Video Nvidia Geforce RTX 5060 8gb Ddr7 Msi Ventus 2x',
    price: 'R$ 2.429,10',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/06/placa-de-video-msi-ventus-2x-5060-8gb-imagem-5-fundo-preto-430x344.webp',
    info: 'Arquitetura: Nvidia GeForce RTX série 5000, com suporte a ray tracing e DLSS.\n Memória: 8GB GDDR7, garantindo desempenho rápido e eficiente.\n Resfriamento: Sistema dual fan Ventus 2X, com alta eficiência térmica.\n Desempenho: Ideal para jogos em alta qualidade gráfica e aplicações exigentes.\n Conexões: DisplayPort e HDMI, compatível com múltiplos monitores.\n Outros: Placa robusta da MSI, combinando desempenho, durabilidade e design confiável.'
,
  },
   {
    id: '90',
    name: 'Placa de Vídeo Sapphire Pulse AMD Radeon Rx 9060 XT Gaming OC 16GB',
    price: 'R$ 3.419,10',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/07/sapphire-pulse-amd-radeon-rx-9060-xt-16gb-imagem-7-fundo-preto-700x700.webp',
    info: 'Arquitetura: AMD Radeon série RX 9000, com suporte a ray tracing e tecnologias avançadas FidelityFX.\n Memória: 16GB GDDR6, excelente para jogos pesados e multitarefas gráficas.\n Resfriamento: Sistema Dual Fan Pulse, eficiente e silencioso.\n Desempenho: Versão OC (overclock de fábrica), ideal para rodar jogos em alta resolução e aplicações exigentes.\n Conexões: DisplayPort e HDMI, suporte a múltiplos monitores.\n Outros: Modelo confiável da Sapphire, unindo potência, estabilidade e ótimo custo-benefício.'
,
  },//1
  {
    id: '91',
    name: 'Placa de Video PowerColor Radeon RX 9070 Reaper, 16GB',
    price: 'R$ 4.389,99',
    image: Pv1,
    info: 'Desempenho: GPU potente com 16GB de memória GDDR6, ideal para jogos em alta resolução e tarefas pesadas.\n Frequência: Alta taxa de clock para ótimo desempenho em gráficos e renderização.\n Conectividade: Interface de 256-bit, garantindo rápida comunicação com a memória.\n Compatibilidade: Suporte às tecnologias mais recentes da AMD, incluindo DirectX 12 Ultimate.\n Outros: Ideal para gamers e criadores de conteúdo que buscam performance máxima em 1440p e 4K.',
  },
  {
    id: '92',
    name: 'Placa de Video XFX Radeon RX 9070 , 16GB, GDDR6, 256-bit, RX-97SWFT3W7',
    price: 'R$ 4.579,99',
    image: Pv2,
    info: 'Desempenho: 16GB de memória GDDR6, oferecendo alta performance para jogos em 1440p e 4K.\n Frequência: Versão OC com clock elevado para melhor desempenho gráfico.\n Refrigeração: Sistema Triple Fan eficiente, mantendo a placa fria mesmo em sessões longas.\n Compatibilidade: Interface 256-bit e suporte às tecnologias mais recentes da AMD, incluindo DirectX 12 Ultimate.\n Outros: Design branco estiloso, ideal para quem busca performance e estética no setup gamer.',
  },
  {
    id: '93',
    name: 'Placa de Video XFX Radeon RX 9070 Swift Triple Fan OC, 16GB, GDDR6,',
    price: 'R$ 4.559,99',
    image: Pv3,
    info: 'Desempenho: 16GB de memória GDDR6, garantindo alta performance para jogos e edição de vídeos em alta resolução.\n Frequência: Versão OC com clock elevado, proporcionando maior desempenho gráfico.\n Refrigeração: Sistema Triple Fan eficiente, mantendo temperaturas baixas mesmo em uso intenso.\n Compatibilidade: Interface 256-bit e suporte às tecnologias mais recentes da AMD, como DirectX 12 Ultimate.\n Outros: Ideal para gamers e criadores de conteúdo que buscam performance máxima com confiabilidade térmica.',
  },
  {
    id: '94',
    name: 'Placa de Video Galax GeForce RTX 5050 1-Click OC, 8GB, GDDR6',
    price: 'R$ 2.059,99',
    image: Pv4,
    info: 'Desempenho: 8GB de memória GDDR6, oferecendo bom desempenho em jogos modernos e tarefas gráficas intermediárias.\n Frequência: Versão 1-Click OC, com overclock automático para maior performance.\n Refrigeração: Sistema eficiente que mantém a placa em temperaturas ideais durante longas sessões.\n Compatibilidade: Interface 128-bit, compatível com tecnologias recentes da NVIDIA, incluindo DirectX 12.\n Outros: Ideal para gamers que buscam performance estável e prática, com fácil configuração de overclock.',
  },
  {
    id: '95',
    name: 'Placa de Video Mancer Radeon RX 580 Streaky V3, 8GB, GDDR5',
    price: 'R$ 779,99',
    image: Pv5,
    info: 'Desempenho: 8GB de memória GDDR5, ideal para jogos em 1080p e multitarefas moderadas.\n Frequência: Boa taxa de clock para performance estável em aplicações e games.\n Refrigeração: Sistema eficiente, mantendo temperaturas adequadas durante uso prolongado.\n Compatibilidade: Interface 256-bit, suportando as tecnologias mais recentes da AMD, incluindo DirectX 12.\n Outros: Ótima opção de custo-benefício para gamers que buscam desempenho sólido sem gastar muito.',
  },
  {
    id: '96',
    name: 'Placa de Video Asus GeForce RTX 5070 , 12GB, GDDR7, 192-bit',
    price: 'R$ 4.459,99',
    image: Pv6,
    info: 'Desempenho: 12GB de memória GDDR7, oferecendo alta performance em jogos 1440p e 4K.\n Frequência: Versão OC com clock elevado, garantindo melhor desempenho gráfico.\n Refrigeração: Sistema eficiente, mantendo a placa fria mesmo em sessões prolongadas.\n Compatibilidade: Interface 192-bit e suporte às tecnologias mais recentes da NVIDIA, incluindo DirectX 12 Ultimate e ray tracing.\n Outros: Design branco estiloso, ideal para gamers que buscam performance e estética em seu setup.',
  },
  {
    id: '97',
    name: 'Placa de Video INNO3D GeForce RTX 5070, 12GB, GDDR7,',
    price: 'R$ 4.149,99',
    image: Pv7,
    info: 'Desempenho: 12GB de memória GDDR7, garantindo alta performance para jogos em 1440p e 4K.\n Frequência: Versão OC com clock elevado para melhor desempenho gráfico.\n Refrigeração: Sistema Twin X2 eficiente, mantendo a placa fria mesmo em uso intenso.\n Compatibilidade: Interface 192-bit, suportando tecnologias modernas da NVIDIA, incluindo DirectX 12 Ultimate e ray tracing.\n Outros: Design branco elegante, ideal para setups gamers que buscam performance e estética.',
  },
  {
    id: '98',
    name: 'Placa de Video TGT GeForce GT610, 2GB, GDDR3, 64-bit, TGT-GT610-2GB',
    price: 'R$ 159,99',
    image: Pv8,
    info: 'Desempenho: 2GB de memória GDDR3, adequada para tarefas gráficas leves e jogos antigos.\n Frequência: Clock padrão, garantindo funcionamento estável para aplicações básicas.\n Refrigeração: Sistema passivo ou básico, suficiente para uso cotidiano.\n Compatibilidade: Interface 64-bit, suportando DirectX 11 e aplicações mais simples.\n Outros: Ideal para quem precisa de uma GPU de baixo custo para PCs de entrada ou uso multimídia.',
  },
];



const products_a = [
  {
    id: '99',
    name: 'Memória DDR4 Redragon Magma 8GB 3200MHz RGB',
    price: 'R$ 182,52',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/09/gm-801-memoria-ddr4-redragon-magma8gb-imagem-6-fundo-preto-700x700.webp',
    info: 'Tipo: Memória DDR4 de 8GB.\n Frequência: 3200MHz, garantindo boa velocidade e desempenho.\n Design: Visual gamer com iluminação RGB personalizável.\n Compatibilidade: Suporte a diversas placas-mãe DDR4.\n Desempenho: Ideal para jogos, multitarefas e produtividade diária.\n Outros: Combina performance, estilo e ótimo custo-benefício.'
,
  },
   {
    id: '100',
    name: 'Memória DDR4 Redragon Rage 8GB 3200MHz CL16 Vermelho',
    price: 'R$ 134,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/09/memoria-ddr4-redragon-rage-3200mhz-vermelha-imagem-1-fundo-preto-700x700.webp',
    info: 'Tipo: Memória DDR4 de 8GB.\n Frequência: 3200MHz, com latência CL16 para maior eficiência.\n Design: Heatsink em vermelho, estilo gamer robusto.\n Compatibilidade: Suporte a diversas placas-mãe DDR4.\n Desempenho: Ótima performance para jogos e multitarefas.\n Outros: Combina velocidade, estabilidade e visual marcante.'
,
  },
   {
    id: '101',
    name: 'MEMORIA KTROK 16G DDR4 3200MHZ DIMM',
    price: 'R$ 251,31',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/08/Memoria-KTROK-16GB-DDR4-3200MHZ-DIMM-2-fundo-preto-700x700.png.webp',
    info: 'Tipo: Memória DDR4 de 16GB no formato DIMM.\n Frequência: 3200MHz, garantindo bom desempenho e estabilidade.\n Design: Visual simples e robusto, focado em eficiência.\n Compatibilidade: Suporte a diversas placas-mãe DDR4.\n Desempenho: Capacidade ideal para jogos, multitarefas e uso profissional.\n Outros: Excelente custo-benefício para quem busca memória confiável e veloz.'
,
  },
   {
    id: '102',
    name: 'Memoria Ddr4 Redragon Flame 8gb Preto',
    price: 'R$ 143,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/02/gm-704-memoria-ddr4-redragon-flame-16gb-preto-imagem-2-fundo-preto-700x700.webp',
    info: 'Tipo: Memória DDR4 de 8GB.\n Frequência: 3200MHz, oferecendo bom desempenho para jogos e tarefas diárias.\n Design: Heatsink em preto, estilo gamer discreto e elegante.\n Compatibilidade: Suporte a diversas placas-mãe DDR4.\n Desempenho: Estabilidade e velocidade ideais para multitarefas e setups gamers.\n Outros: Combina performance confiável com design moderno.'
,
  },
   {
    id: '103',
    name: 'Memória DDR4 8gb Redragon Rage Branco 3200mhz/cl16',
    price: 'R$ 157,41',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/06/gm-711-rage-8gb-ddr4-3200mhz-branco-imagem-1-fundo-preto-700x700.webp',
    info: 'Tipo: Memória DDR4 de 8GB.\n Frequência: 3200MHz, com latência CL16 para maior eficiência.\n Design: Heatsink na cor branca, com visual gamer moderno e clean.\n Compatibilidade: Suporte a diversas placas-mãe DDR4.\n Desempenho: Ótima performance para jogos, multitarefas e produtividade.\n Outros: Combina velocidade, estabilidade e estilo diferenciado.'
,
  },
   {
    id: '104',
    name: 'Memória DDR4 16gb Redragon Rage Branco 3200mhz/cl16',
    price: 'R$ 251,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/06/gm-711-rage-8gb-ddr4-3200mhz-branco-imagem-2-fundo-preto-700x700.webp',
    info: 'Tipo: Memória DDR4 de 16GB.\n Frequência: 3200MHz, com latência CL16 para melhor eficiência.\n Design: Heatsink branco, estilo gamer moderno e clean.\n Compatibilidade: Suporte a diversas placas-mãe DDR4.\n Desempenho: Excelente performance para jogos pesados, multitarefas e uso profissional.\n Outros: Une velocidade, estabilidade e visual diferenciado para setups gamers.'
,
  },
     {
    id: '105',
    name: 'Memória DDR4 8gb Redragon Rage 3200mhz/cl16 Preto',
    price: 'R$ 152,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/06/gm-707-rage-8g-bddr4-3200mhz-preto-imagem-1-fundo-preto-700x700.webp',
    info: 'Tipo: Memória DDR4 de 8GB.\n Frequência: 3200MHz, com latência CL16 para maior eficiência.\n Design: Heatsink preto, com visual gamer robusto e elegante.\n Compatibilidade: Suporte a diversas placas-mãe DDR4.\n Desempenho: Performance estável e veloz para jogos e multitarefas.\n Outros: Combina confiabilidade, estilo e ótimo custo-benefício.'
,
  },
     {
    id: '106',
    name: 'MEMORIA KTROK 8BG DDR4 3200MHZ DIMM',
    price: 'R$ 155,66',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/08/Memoria-KTROK-8GB-DDR4-3200MHZ-DIMM-fundo-preto-700x700.png.webp',
    info: 'Tipo: Memória DDR4 de 8GB no formato DIMM.\n Frequência: 3200MHz, oferecendo velocidade estável para jogos e multitarefas.\n Design: Visual simples e resistente, focado em eficiência.\n Compatibilidade: Suporte a diversas placas-mãe DDR4.\n Desempenho: Boa performance para setups de entrada e intermediários.\n Outros: Opção acessível e confiável para quem busca custo-benefício.'
,
  },
     {
    id: '107',
    name: 'Memória DDR5 16gb 6400mhz Hiksemi Sword',
    price: 'R$ 662,31',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/06/memoria-hiksemi-sword-16gb-ddr4-6400mhz-modelo-hsc516u64a04z5-16g-imagem-4-fundo-preto-700x689.webp',
    info: 'Tipo: Memória DDR5 de 16GB.\n Frequência: 6400MHz, oferecendo altíssimo desempenho e velocidade.\n Design: Heatsink moderno e robusto, estilo gamer.\n Compatibilidade: Suporte a placas-mãe DDR5 compatíveis.\n Desempenho: Ideal para jogos pesados, multitarefas e aplicações profissionais.\n Outros: Combina performance de ponta, estabilidade e visual moderno para setups avançados.'
,
  },
     {
    id: '108',
    name: 'Memória DDR4 Redragon Solar 8GB 3600MHz RGB',
    price: 'R$ 161,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/09/gm-805-memoria-ddr4-redragon-solar-8gb-imagem-1-fundo-preto-700x700.webp',
    info: 'Tipo: Memória DDR4 de 8GB.\n Frequência: 3600MHz, garantindo alto desempenho e velocidade.\n Design: Heatsink com iluminação RGB personalizável, estilo gamer moderno.\n Compat'
,
  },
];

const products_b = [
  {
    id: '109',
    name: 'SSD 2.5” Macrovip Premium 240GB SATA III Preto e Verde',
    price: 'R$ 143,39',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/08/ssd-240gb-macrovip-imagem-1-fundo-preto-700x700.webp',
    info: 'Tipo: SSD SATA III 2.5”, capacidade de 240GB.\n Velocidade: Leitura e escrita rápidas, ideal para sistemas operacionais e programas.\n Design: Preto com detalhes verdes, compacto e resistente.\n Compatibilidade: Suporte a PCs, notebooks e dispositivos com entrada SATA III.\n Desempenho: Melhora o tempo de boot, carregamento de jogos e aplicações.\n Outros: SSD confiável e durável, excelente custo-benefício para quem busca desempenho e estabilidade.'
,
  },
    {
    id: '110',
    name: 'Ssd Sata 6gb/s 2.5 Spark Redragon 960gb 550mb/s-r 480mb/s-w',
    price: 'R$ 386,32',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/04/gd-308-ssd-sata-25-redragon-spark-960gb-imagem-1-fundo-preto-700x700.webp',
    info: 'Tipo: SSD SATA III 2.5” com capacidade de 960GB.\n Velocidade: Leitura de 550MB/s e escrita de 480MB/s, garantindo desempenho rápido para sistemas e jogos.\n Design: Compacto e resistente, padrão 2.5”.\n Compatibilidade: Suporte a PCs, notebooks e dispositivos com entrada SATA III.\n Desempenho: Ideal para melhorar o boot do sistema, carregar jogos e programas pesados rapidamente.\n Outros: SSD confiável e durável, oferecendo excelente custo-benefício e performance para armazenamento de grande capacidade.'
,
  },
    {
    id: '111',
    name: 'Ssd-externo Ignis Portatil Redragon 1tb Preto Usb Usb-c',
    price: 'R$ 492,15',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/04/ed-204-ssd-ext-ignis-portatil-redragon-1tb-preto-imagem-1-fundo-preto-430x430.webp',
    info: 'Tipo: SSD externo portátil com capacidade de 1TB.\n Conexão: USB e USB-C, compatível com PCs, notebooks e dispositivos móveis.\n Design: Compacto, robusto e na cor preta, ideal para transporte seguro.\n Velocidade: Transferência rápida de dados, garantindo eficiência em backups e armazenamento.\n Compatibilidade: Plug & play, sem necessidade de instalação adicional.\n Outros: Perfeito para quem busca armazenamento externo confiável, rápido e portátil, com estilo gamer.'
,
  },
    {
    id: '112',
    name: 'Ssd-m2-pcle 4.0 Blaze Redragon 1tb',
    price: 'R$ 517,60',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/02/gd-703-ssd-m2-blaze-redragon-512gb-imagem-4-fundo-preto-430x430.webp',
    info: 'Tipo: SSD M.2 NVMe PCIe 4.0 com capacidade de 1TB.\n Velocidade: Altíssima velocidade de leitura e escrita, ideal para jogos e aplicações pesadas.\n Design: Compacto e robusto, padrão M.2 2280.\n Compatibilidade: Suporte a placas-mãe com slot M.2 PCIe 4.0.\n Desempenho: Excelente para reduzir tempos de carregamento e aumentar a performance geral do sistema.\n Outros: SSD confiável e durável, oferecendo alto desempenho para setups gamers e profissionais.'

,
  },
    {
    id: '113',
    name: 'Ssd-m2-pcle 4.0 Blaze Redragon 512gb',
    price: 'R$ 365,39',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/02/gd-703-ssd-m2-blaze-redragon-512gb-imagem-1-fundo-preto-430x430.webp',
    info: 'Tipo: SSD M.2 NVMe PCIe 4.0 com capacidade de 512GB.\n Velocidade: Altíssima velocidade de leitura e escrita, ideal para jogos e aplicações exigentes.\n Design: Compacto e robusto, padrão M.2 2280.\n Compatibilidade: Suporte a placas-mãe com slot M.2 PCIe 4.0.\n Desempenho: Perfeito para reduzir tempos de carregamento e aumentar a performance geral do sistema.\n Outros: SSD confiável e durável, oferecendo alto desempenho para setups gamers e profissionais que buscam velocidade e eficiência.'
,
  },
    {
    id: '114',
    name: 'SSD M2 NVMe Gen.4 Hiksemi Future Lite 1024GB 7000/Read 6000/Write',
    price: 'R$ 492,62',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/04/FutureLite-430x423.png.webp',
    info: 'Tipo: SSD M.2 NVMe PCIe 4.0 com capacidade de 512GB.\n Velocidade: Altíssima velocidade de leitura e escrita, ideal para jogos e aplicações exigentes.\n Design: Compacto e robusto, padrão M.2 2280.\n Compatibilidade: Suporte a placas-mãe com slot M.2 PCIe 4.0.\n Desempenho: Perfeito para reduzir tempos de carregamento e aumentar a performance geral do sistema.\n Outros: SSD confiável e durável, oferecendo alto desempenho para setups gamers e profissionais que buscam velocidade e eficiência.'

,
  },
    {
    id: '115',
    name: 'Ssd-m2-pcle 3.0 Ember Redragon 1tb 2460mb/s-r 2475mb/s-w',
    price: 'R$ 482,90',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/04/gd-404-ssd-m2-ember-redragon-1tb-imagem-1-fundo-preto-430x430.webp',
    info: 'Tipo: SSD M.2 NVMe PCIe 3.0 com capacidade de 1TB.\n Velocidade: Leitura de 2460MB/s e escrita de 2475MB/s, garantindo desempenho rápido para jogos e aplicações.\n Design: Compacto e robusto, padrão M.2 2280.\n Compatibilidade: Suporte a placas-mãe com slot M.2 PCIe 3.0.\n Desempenho: Ideal para reduzir tempos de carregamento e melhorar a performance geral do sistema.\n Outros: SSD confiável e durável, excelente para gamers e profissionais que buscam alta velocidade de armazenamento.'
,
  },
];

const products_c = [
  {
    id: '116',
    name: 'Fonte Atx 650w Ac650 80+plus Bronze Acer Modular Preto',
    price: 'R$ 404,92',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/05/fonte-acer-imagem-1-fundo-preto-700x700.webp',
    info: 'Potência: 650W, suficiente para setups gamers e PCs de alto desempenho.\n Certificação: 80+ Plus Bronze, garantindo eficiência energética e menor desperdício de energia.\n Modularidade: Totalmente modular, facilitando a organização dos cabos.\n Conectores: Compatível com placas-mãe ATX e múltiplos dispositivos.\n Design: Preto, compacto e robusto, ideal para gabinetes Mid Tower.\n Outros: Fonte confiável e durável, proporcionando estabilidade e segurança para seu sistema.'
,
  },
   {
    id: '117',
    name: 'FONTE BE QUIET SYSTEM POWER 10 U 750 WATTS 80 PLUS BRONZE',
    price: 'R$ 570,90',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/08/bequiet_2_1200x1200-700x700.webp',
    info: 'Potência: 750W, ideal para PCs gamers e estações de trabalho.\n Certificação: 80 Plus Bronze, garantindo eficiência energética e menor desperdício de energia.\n Conectores: Compatível com placas-mãe ATX e diversos periféricos.\n Design: Preto, robusto e silencioso, com ventilador eficiente.\n Modularidade: Não modular, cabos integrados para fácil instalação.\n Outros: Fonte confiável e durável, oferecendo estabilidade e segurança para sistemas de alto desempenho.'
,
  },
   {
    id: '118',
    name: 'Fonte Deepcool PL550D 550W 80 Plus Bronze ATX 3.0 Sem Cabo',
    price: 'R$ 409,81',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/08/fonte-deepcool-pl550d-wo-v2-80-plus-bronze-imagem-4-fundo-preto-430x430.webp',
    info: 'Potência: 550W, adequada para PCs de entrada e setups gamers leves.\n Certificação: 80 Plus Bronze, garantindo eficiência energética e menor desperdício de energia.\n Conectores: Compatível com placas-mãe ATX e periféricos padrão.\n Modularidade: Sem cabos inclusos, possibilitando uso de cabos próprios.\n Design: Compacto e robusto, na cor preta.\n Outros: Fonte confiável e segura, ideal para quem busca eficiência e economia em sistemas básicos.'
,
  },
   {
    id: '119',
    name: 'Fonte Gamer Atx 550w Ac550 Preta 80+ Plus Bronze Acer',
    price: 'R$ 280,42',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/05/fonte-acer-imagem-1-fundo-preto-1-430x430.webp',
    info: 'Potência: 550W, ideal para PCs gamers de entrada e sistemas intermediários.\n Certificação: 80+ Plus Bronze, garantindo eficiência energética e menor desperdício de energia.\n Conectores: Compatível com placas-mãe ATX e múltiplos periféricos.\n Design: Preto, compacto e resistente, adequado para gabinetes Mid Tower.\n Modularidade: Não modular, cabos fixos.\n Outros: Fonte confiável, proporcionando estabilidade e segurança para setups gamers básicos.'
,
  },
   {
    id: '120',
    name: 'Fonte Gamer Gamdias Kratos E1-500 500w Rgb Gd-z500zzz',
    price: 'R$ 170,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/02/fonte-gamdias-gd-kratos-e1-500-500w-rgb-imagem-3-fundo-preto-1-430x431.webp',
    info: 'Potência: 500W, ideal para PCs gamers de entrada e setups compactos.\n Certificação: 80 Plus (não especificado), garantindo eficiência energética confiável.\n Iluminação: RGB integrado, oferecendo visual gamer estiloso.\n Conectores: Compatível com placas-mãe ATX e periféricos padrão.\n Design: Preto, compacto e robusto.\n Outros: Fonte confiável para quem busca estabilidade, eficiência e estilo gamer em sistemas menores.'
,
  },
   {
    id: '121',
    name: 'Fonte Onepower De 500 Watts Autoswitch S/ Cabo Mp-500',
    price: 'R$ 127,42',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/04/fonte-onepower-de-500-watts-opasw-110-220v-mp-500-opasw-imagem-1-fundo-preto-430x430.webp',
    info: 'Potência: 500W, adequada para PCs de entrada e sistemas básicos.\n Certificação: Eficiência padrão, sem certificação 80 Plus especificada.\n Conectores: Compatível com placas-mãe ATX e periféricos básicos.\n Modularidade: Sem cabos inclusos, possibilitando o uso de cabos próprios.\n Design: Compacta e resistente, na cor preta.\n Outros: Fonte prática e funcional, ideal para quem busca custo-benefício em sistemas simples.'
,
  },
   {
    id: '122',
    name: 'Fonte Redragon RGPS 400W, 80 Plus White, PFC Ativo, GC-PS012 – SEM CABO',
    price: 'R$ 195,42',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/07/fonte-gamer-400-watts-80-plus-white-gc-ps012-imagem-5-fundo-preto-150x150.webp',
    info: 'Potência: 400W, adequada para PCs de entrada e sistemas compactos.\n Certificação: 80 Plus White, garantindo eficiência energética básica.\n PFC: Ativo, proporcionando melhor estabilidade e proteção elétrica.\n Conectores: Compatível com placas-mãe ATX e periféricos padrão.\n Modularidade: Sem cabos inclusos, permitindo o uso de cabos próprios.\n Design: Compacta e robusta, na cor preta.\n Outros: Fonte confiável e econômica, ideal para sistemas simples e setups de baixo consumo.'
,
  },
   {
    id: '123',
    name: 'Fonte Gamer Redragon 500 Watts 80 Plus Bronze',
    price: 'R$ 283,99',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/04/fonte-redragon-500w-gc-ps001-1-imagem-2-fundo-preto-430x430.webp',
    info: 'Potência: 500W, ideal para PCs gamers de entrada e sistemas intermediários.\n Certificação: 80 Plus Bronze, garantindo eficiência energética e menor desperdício de energia.\n Conectores: Compatível com placas-mãe ATX e periféricos padrão.\n Design: Preto, compacto e robusto, adequado para gabinetes Mid Tower.\n Modularidade: Não modular, cabos fixos.\n Outros: Fonte confiável, proporcionando estabilidade e segurança para setups gamers básicos.'
,
  },
   {
    id: '124',
    name: 'Fonte Gamer Redragon 600w 80 Plus Bronze Preto S/cabo Ps024',
    price: 'R$ 322,92',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/05/fonte-redragon-600w-80-plus-bronze-gc-ps024-rgps-imagem-3-fundo-preto-430x430.webp',
    info: 'Potência: 600W, ideal para PCs gamers intermediários e setups robustos.\n Certificação: 80 Plus Bronze, garantindo eficiência energética e menor desperdício de energia.\n Conectores: Compatível com placas-mãe ATX e múltiplos periféricos.\n Design: Preto, compacto e resistente, adequado para gabinetes Mid Tower.\n Modularidade: Sem cabos inclusos, possibilitando uso de cabos próprios.\n Outros: Fonte confiável, proporcionando estabilidade, segurança e performance para sistemas gamers.'
,
  },
   {
    id: '125',
    name: 'Fonte Gamdias Helios M1-550B 550W 80 Plus Bronze PFC S/CABO',
    price: 'R$ 314,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/07/fonte-gamdias-helios-m1-550b-la-watts-80-plus-bronze-imagem-1-fundo-preto-430x430.webp',
    info: 'Potência: 550W, ideal para PCs gamers intermediários e setups compactos.\n Certificação: 80 Plus Bronze, garantindo eficiência energética e menor desperdício de energia.\n PFC: Ativo, oferecendo maior estabilidade e proteção elétrica.\n Conectores: Compatível com placas-mãe ATX e periféricos padrão.\n Modularidade: Sem cabos inclusos, permitindo uso de cabos próprios.\n Design: Preto, compacto e robusto, adequado para gabinetes Mid Tower.\n Outros: Fonte confiável e durável, perfeita para quem busca eficiência e estabilidade em sistemas gamers.'
,
  },
];

const products_d = [
  {
    id: '126',
    name: 'Gabinete Gamer Gamdias Aura Gc2 Elite Argb Preto – Mid Tower',
    price: 'R$ 314,10',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/02/gabinete-gamdias-aura-gc2-elite-preto-imagem-10-fundo-preto-700x700.webp',
    info: 'Design: Estrutura moderna Mid Tower, na cor preta, com laterais em vidro temperado.\n Iluminação: ARGB personalizável, com múltiplos efeitos visuais.\n Compatibilidade: Suporta placas-mãe ATX, Micro-ATX e Mini-ITX.\n Refrigeração: Espaço para várias ventoinhas e radiadores de watercooling.\n Expansão: Suporte para múltiplas unidades de armazenamento e placas de vídeo de grande porte.\n Outros: Gabinete robusto e funcional, ideal para montar setups gamer completos e estilizados.'
,
  },
    {
    id: '127',
    name: 'Gabinete Kalkan Joturn Preto 4 Fans Argb Mid Tower Vidro Tem',
    price: 'R$ 357,64',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/05/gabinete-klk00038-joturn-preto-com-4-fans-imagem-1-fundo-preto-430x430.webp',
    info: 'Design: Mid Tower moderno, na cor preta, com lateral em vidro temperado.\n Iluminação: ARGB com 4 ventoinhas inclusas e efeitos personalizáveis.\n Compatibilidade: Suporta placas-mãe ATX, Micro-ATX e Mini-ITX.\n Refrigeração: Ótima circulação de ar com suporte para ventoinhas adicionais e radiadores.\n Expansão: Espaço para múltiplos drives e placas de vídeo grandes.\n Outros: Gabinete resistente e estiloso, ideal para setups gamers completos e visual impactante.'
,
  },
    {
    id: '128',
    name: 'Gabinete Kalkan Midgard Matx Midtower Preto S/ Fan S/ Fonte',
    price: 'R$ 351,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/06/gabinete-klk00039-midgard-m-atx-preto-imagem-1-fundo-preto-700x700.webp',
    info: 'Design: Mid Tower compacto, na cor preta, com visual minimalista.\n Iluminação: Sem iluminação inclusa, compatível com ARGB opcional.\n Compatibilidade: Suporta placas-mãe mATX e Mini-ITX.\n Refrigeração: Espaço para instalação de ventoinhas adicionais, sem fans inclusas.\n Expansão: Suporte para múltiplos drives e placas de vídeo de médio porte.\n Outros: Gabinete robusto e funcional, ideal para montar setups personalizados com componentes à escolha do usuário.'
,
  },
    {
    id: '129',
    name: 'Gabinete Redragon Deflect Preto Mid Tower Vidro CA-609B',
    price: 'R$ 303,10',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/08/gabinete-redragon-deflect-preto-ca609b-imagem-1-fundo-preto-700x525.webp',
    info: 'Design: Mid Tower moderno, na cor preta, com lateral em vidro temperado.\n Iluminação: Suporte para ARGB, com efeitos personalizáveis (ventoinhas não inclusas).\n Compatibilidade: Suporta placas-mãe ATX, Micro-ATX e Mini-ITX.\n Refrigeração: Espaço para múltiplas ventoinhas e radiadores de watercooling.\n Expansão: Suporte para vários drives e placas de vídeo de grande porte.\n Outros: Gabinete resistente e estiloso, ideal para montar setups gamers completos.'
,
  },
  {//1
    id: '130',
    name: 'Gabinete Gamer Cooler Master Sneaker X Red, Mini-Tower',
    price: 'R$ 2.999,99',
    image: Gb1,
    info: 'Tipo: Gabinete gamer exclusivo em formato inovador inspirado em tênis.\nModelo: Cooler Master Sneaker X Red, Mini-Tower.\nFonte: Acompanha fonte SFX de 850W de alta eficiência.\nRefrigeração: Incluso Water Cooler Flux 360mm para máximo desempenho térmico.\nAcessórios: Cabo Riser PCI-e incluso para instalação otimizada da placa de vídeo.\nVentoinhas: 1 Fan MF120 Halo incluso, com iluminação ARGB.\nDesign: Estrutura premium com visual ousado em formato de sneaker vermelho, ideal para setups diferenciados.\nOutros: Produto de edição especial, unindo performance avançada e design exclusivo.',
  },
  {
    id: '131',
    name: 'Gabinete Gamer Geometric Future Model 4 King Arthur, Mid-Tower',
    price: 'R$ 659,99',
    image: Gb2,
    info: 'Mid-Tower, Lateral de Vidro, Cor Branco, Modelo GEO-M4-KAW, compatível com placas-mãe ATX / Micro-ATX / Mini-ITX, suporte a múltiplas ventoinhas e radiadores, estrutura premium e excelente gerenciamento de cabos.',
  },
  {
    id: '132',
    name: 'Gabinete Gamer Geometric Future Model 8 Dharma, Mid-Tower,',
    price: 'R$ 1.119,99',
    image: Gb3,
    info: 'Mid-Tower, Modelo Geometric Future Model 8 Dharma, design robusto e moderno, compatível com placas-mãe ATX / Micro-ATX / Mini-ITX, suporte a múltiplos radiadores e ventoinhas, estrutura otimizada para fluxo de ar e gerenciamento de cabos',
  },
  {
    id: '133',
    name: 'Gabinete Gamer Be Quiet! Light Base 900 FX, ARGB, Full-Tower',
    price: 'R$ 1.799,99',
    image: Gb4,
    info: 'Full-Tower, Modelo Be Quiet! Light Base 900 FX, ARGB integrado, lateral de vidro temperado, acompanha 4 fans de alta performance, cor preta, amplo espaço interno para placas-mãe até E-ATX, múltiplos radiadores e excelente fluxo de ar.'
,
  },
  {
    id: '134',
    name: 'Gabinete Gamer Geometric Future Model 5, Mid-Tower, Lateral de Vidro',
    price: 'R$ 689,99',
    image: Gb5,
    info: 'Mid-Tower, Modelo Geometric Future Model 5, lateral de vidro temperado, design preto com detalhes em amarelo, suporte para placas-mãe ATX/Micro-ATX/ITX, boa refrigeração com espaço para múltiplos fans e radiadores.'
,
  },
];

const products_e = [
  {
    id: '135',
    name: 'Air Cooler Redragon Tyr Cc-9104 – Azul',
    price: 'R$ 87,21',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/02/air-cooler-redragon-cc-9104b-tyr-led-azul-imagem-1-fundo-preto-700x700.webp',
    info: 'Tipo: Cooler a ar para processadores.\n Compatibilidade: Suporte a diversos sockets Intel e AMD.\n Ventoinha: Design com LED azul, eficiente na dissipação de calor.\n Refrigeração: Heatpipes e ventilador de alta performance, mantendo temperaturas baixas.\n Instalação: Fácil montagem em placas-mãe compatíveis.\n Outros: Ideal para gamers e usuários que buscam desempenho térmico confiável com estilo.'

,
  },
    {
    id: '136',
    name: 'Air Cooler Niord Redragon Cc-1053 2 Torres 2 Fans 180w Tdp',
    price: 'R$ 269,71',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/04/air-cooler-niord-redragon-modelo-cc-1053-imagem-2-fundo-preto-700x700.webp',
    info: 'Tipo: Cooler a ar com design de duas torres.\n Compatibilidade: Suporte a diversos sockets Intel e AMD.\n Ventoinhas: 2 fans integradas para máxima eficiência na dissipação de calor.\n Refrigeração: Capacidade TDP de 180W, ideal para processadores de alto desempenho.\n Instalação: Montagem prática em placas-mãe compatíveis.\n Outros: Cooler robusto e eficiente, perfeito para gamers e usuários que buscam refrigeração avançada.'
,
  },
    {
    id: '137',
    name: 'Water Cooler Geometric Future Eskimo Pro 42 ARGB 420mm Preto',
    price: 'R$ 694,78',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/08/geo-ep-42b-eskimo-pro-42-preto-imagem-1-fundo-preto-700x700.webp',
    info: 'Tipo: Water Cooler All-in-One (AIO) com radiador de 420mm.\n Compatibilidade: Suporte a diversos sockets Intel e AMD.\n Ventoinhas: 3x 140mm ARGB, proporcionando ótima circulação de ar e visual gamer.\n Refrigeração: Radiador de 420mm com alta eficiência térmica, ideal para processadores de alto desempenho.\n Instalação: Fácil montagem e manutenção simples.\n Outros: Design moderno e elegante, combinando desempenho avançado com estética gamer.'
,
  },
    {
    id: '138',
    name: 'Air Cooler Gamdias Boreas E1-410 Led Vermelho | 4 heat pipes',
    price: 'R$ 80,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/07/air-cooler-boreas-e1-410-red-gamdias-vermelho-imagem-1-fundo-preto-700x700.webp',
    info: 'Tipo: Cooler a ar para processadores.\n Compatibilidade: Suporte a diversos sockets Intel e AMD.\n Ventoinha: LED vermelho integrado, oferecendo visual gamer atraente.\n Refrigeração: 4 heat pipes para melhor dissipação de calor e eficiência térmica.\n Instalação: Montagem prática em placas-mãe compatíveis.\n Outros: Ideal para gamers e usuários que buscam refrigeração eficiente com estilo.'
,
  },
    {
    id: '139',
    name: 'Water Cooler Kalkan Alpha 360mm Argb Com Tela Digital Preto',
    price: 'R$ 404,20',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/04/kalkan-water-cooler-klk00048-alpha-360-argb-preto-imagem-1-fundo-preto-700x700.webp',
    info: 'Tipo: Water Cooler All-in-One (AIO) com radiador de 360mm.\n Compatibilidade: Suporte a diversos sockets Intel e AMD.\n Ventoinhas: 3x 120mm ARGB, proporcionando excelente circulação de ar e efeitos visuais.\n Refrigeração: Radiador de 360mm com alta eficiência térmica, ideal para processadores potentes.\n Tela Digital: Mostra informações em tempo real, como temperatura e status do cooler.\n Instalação: Montagem prática e rápida.\n Outros: Design moderno e sofisticado, unindo performance avançada com estética gamer.'

,
  },
    {
    id: '140',
    name: 'Water Cooler Thermal Take Th280 V2 Ultra Argb Preto 280mm',
    price: 'R$ 1.601,90',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/06/water-cooler-thermal-take-th280-v2-preto-imagem-3-fundo-preto-700x700.webp',
    info: 'Tipo: Water Cooler All-in-One (AIO) com radiador de 280mm.\n Compatibilidade: Suporte a diversos sockets Intel e AMD.\n Ventoinhas: 2x 140mm ARGB, oferecendo ótima circulação de ar e efeitos visuais.\n Refrigeração: Radiador de 280mm com alta eficiência térmica, ideal para processadores de alto desempenho.\n Instalação: Montagem prática em placas-mãe compatíveis.\n Outros: Design moderno e elegante, combinando performance avançada com estética gamer.'
,
  },
    {
    id: '141',
    name: 'Air Cooler Redragon Tyr Cc-9104 – Rainbow',
    price: 'R$ 107,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2017/06/air-cooler-redragon-cc-9104-tyr-rainbow-imagem-5-fundo-preto-700x700.webp',
    info: 'Tipo: Cooler a ar para processadores.\n Compatibilidade: Suporte a diversos sockets Intel e AMD.\n Ventoinha: LED Rainbow integrado, oferecendo visual gamer colorido.\n Refrigeração: Heatpipes e ventilador de alta performance, mantendo temperaturas baixas.\n Instalação: Fácil montagem em placas-mãe compatíveis.\n Outros: Ideal para gamers e usuários que buscam desempenho térmico confiável com estilo vibrante.'
,
  },
    {
    id: '142',
    name: 'Air Cooler DeepCool AK500 WH Branco WHNNMT-G 240W Tdp',
    price: 'R$ 478,17',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/08/r-ak500-whnnmt-g-cooler-deepcool-ak500-wh-branco-modelo-r-ak500-whnnmt-g-imagem-10-fundo-preto-700x413.webp',
    info: 'Tipo: Cooler a ar para processadores.\n Compatibilidade: Suporte a diversos sockets Intel e AMD.\n Ventoinha: Design em branco, eficiente e silenciosa.\n Refrigeração: Capacidade TDP de 240W, ideal para processadores de alto desempenho.\n Instalação: Montagem prática em placas-mãe compatíveis.\n Outros: Cooler robusto e confiável, perfeito para setups que buscam alto desempenho térmico com estilo clean.'

,
  },
    {
    id: '143',
    name: 'Water Cooler Msi Mag Coreliquid 240r V2 White Argb',
    price: 'R$ 899,10',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/06/water-cooler-msi-corepro-liquid-240-branco-imagem-2-fundo-preto-150x150.webp',
    info: 'Tipo: Water Cooler All-in-One (AIO) com radiador de 240mm.\n Compatibilidade: Suporte a diversos sockets Intel e AMD.\n Ventoinhas: 2x 120mm ARGB, oferecendo excelente circulação de ar e efeitos visuais.\n Refrigeração: Radiador de 240mm com alta eficiência térmica, ideal para processadores de médio e alto desempenho.\n Design: Branco elegante com iluminação ARGB personalizável.\n Instalação: Montagem prática e rápida.\n Outros: Combina performance eficiente com estilo moderno para setups gamers.'
,
  },
    {
    id: '144',
    name: 'Air Cooler Fsp Mp7 Argb Preto 6 Heat Pipes AM4/AM5 ',
    price: 'R$ 269,91',
    image:
      'https://levelupshop.com.br/wp-content/uploads/2025/05/air-cooler-mp7-argb-air-cooler-mp7-argb-imagem-9-fundo-preto-700x700.webp',
    info: 'Tipo: Cooler a ar para processadores.\n Compatibilidade: Suporte a sockets Intel (LGA 1851, 1700, 1200) e AMD (AM4/AM5).\n Ventoinha: ARGB integrada, oferecendo visual gamer personalizável.\n Refrigeração: 6 heat pipes para excelente dissipação de calor e desempenho térmico.\n Instalação: Montagem prática em placas-mãe compatíveis.\n Outros: Ideal para gamers e usuários que buscam refrigeração eficiente com estilo moderno.'
,
  },

];

export function Componentes() {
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

  const flatListRefB = useRef(null);
  const [currentIndexB, setCurrentIndexB] = useState(0);

  const flatListRefC = useRef(null);
  const [currentIndexC, setCurrentIndexC] = useState(0);

  const flatListRefD = useRef(null);
  const [currentIndexD, setCurrentIndexD] = useState(0);

  const flatListRefE = useRef(null);
  const [currentIndexE, setCurrentIndexE] = useState(0);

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
        <Text style={styles.title}>Componentes</Text>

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
        <Text style={styles.subtitle}>Placa mãe</Text>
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
        <Text style={styles.subtitle}>Processadores (CPU)</Text>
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
        <Text style={styles.subtitle}>Placas de vídeo (GPU)</Text>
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
        <Text style={styles.subtitle}>Memória RAM</Text>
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
         <Text style={styles.subtitle}>Armazenamento (HDs, SSDs)</Text>
        <View style={styles.carouselWrapper}>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefB, currentIndexB - 1, setCurrentIndexB, products_b)}>
            <Text style={styles.arrowText}>{'<'}</Text>
          </TouchableOpacity>
          <FlatList
            ref={flatListRefB}
            data={products_b}
            renderItem={renderItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.flatListContainer}
          />
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefB, currentIndexB + 1, setCurrentIndexB, products_b)}>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
        </View>
         <Text style={styles.subtitle}>Fontes de alimentação</Text>
        <View style={styles.carouselWrapper}>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefC, currentIndexC - 1, setCurrentIndexC, products_c)}>
            <Text style={styles.arrowText}>{'<'}</Text>
          </TouchableOpacity>
          <FlatList
            ref={flatListRefC}
            data={products_c}
            renderItem={renderItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.flatListContainer}
          />
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefC, currentIndexC + 1, setCurrentIndexC, products_c)}>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
        </View>
                 <Text style={styles.subtitle}>Gabinetes</Text>
        <View style={styles.carouselWrapper}>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefD, currentIndexD - 1, setCurrentIndexD, products_d)}>
            <Text style={styles.arrowText}>{'<'}</Text>
          </TouchableOpacity>
          <FlatList
            ref={flatListRefD}
            data={products_d}
            renderItem={renderItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.flatListContainer}
          />
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefD, currentIndexD + 1, setCurrentIndexD, products_d)}>
            <Text style={styles.arrowText}>{'>'}</Text>
          </TouchableOpacity>
        </View>
                 <Text style={styles.subtitle}>Sistemas de refrigeração (air cooler, water cooler)</Text>
        <View style={styles.carouselWrapper}>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefE, currentIndexE - 1, setCurrentIndexE, products_e)}>
            <Text style={styles.arrowText}>{'<'}</Text>
          </TouchableOpacity>
          <FlatList
            ref={flatListRefE}
            data={products_e}
            renderItem={renderItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.flatListContainer}
          />
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => scrollToIndex(flatListRefE, currentIndexE + 1, setCurrentIndexE, products_e)}>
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
    fontWeight: 'bold',
    backgroundColor:'#6b2f69',
    borderRadius:20,
    width:300,
     textAlign: 'center',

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