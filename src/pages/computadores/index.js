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
import PC1 from '../../assets/pc/PC1.webp';
import PC2 from '../../assets/pc/PC2.webp';
import PC3 from '../../assets/pc/PC3.webp';
import PC4 from '../../assets/pc/PC4.webp';
import PC5 from '../../assets/pc/PC5.webp';
import PC6 from '../../assets/pc/PC6.webp';
import PC7 from '../../assets/pc/PC7.webp';
import PC8 from '../../assets/pc/PC8.webp';
import PC9 from '../../assets/pc/PC9.webp';
import PC10 from '../../assets/pc/PC10.webp';

import Hm1 from '../../assets/hm/Hm1.webp';
import Hm2 from '../../assets/hm/Hm2.webp';
import Hm3 from '../../assets/hm/Hm3.webp';
import Hm4 from '../../assets/hm/Hm4.webp';
import Hm5 from '../../assets/hm/Hm5.webp';
import Hm6 from '../../assets/hm/Hm6.webp';
import Hm7 from '../../assets/hm/Hm7.webp';
import Hm8 from '../../assets/hm/Hm8.webp';
import Hm9 from '../../assets/hm/Hm9.webp';


const screenWidth = Dimensions.get('window').width;

const products = [
   {
    id: '49',
    name: 'Highflyer, Intel Core Ultra 9 285K, GeForce RTX 5090 32GB, 32GB DDR5',
    price: 'R$ 28.399,97',
    image: PC8,
    info: 'Tipo: PC Gamer montado para alto desempenho em jogos, criação de conteúdo e multitarefas pesadas.\nProcessador: Intel Core Ultra 9 285K, com múltiplos núcleos e threads, oferecendo desempenho extremo para jogos e aplicações profissionais.\nPlaca de Vídeo: NVIDIA GeForce RTX 5090 com 32GB de memória GDDR6X, suporte a Ray Tracing e DLSS 3.0 para gráficos de última geração.\nMemória RAM: 32GB DDR5, ideal para jogos modernos, streaming, edição de vídeo e multitarefa intensa.\nArmazenamento: SSD M.2 NVMe de 2TB, proporcionando inicialização rápida e carregamento ágil de jogos, aplicativos e arquivos pesados.\nSistema Operacional: Windows 11 Pro, pronto para uso imediato.\nDesign: Gabinete Highflyer com painel lateral em vidro temperado e iluminação ARGB, proporcionando visual moderno e sofisticado.\nOutros: Sistema de refrigeração avançado com Water Cooler ARGB, garantindo temperaturas ideais mesmo em sessões intensas de uso.',
  },
   {
    id: '43',
    name: 'Oazehell VIII, AMD Ryzen 5 5500X3D, GeForce RTX 4060 Ti 8GB, 16GB DDR4',
    price: 'R$ 5.517,42',
    image: PC2,
    info: 'Tipo: PC Gamer montado para alto desempenho em jogos e multitarefas.\nProcessador: AMD Ryzen 5 5500X3D, 6 núcleos e 12 threads, com tecnologia 3D V-Cache para desempenho superior em jogos.\nPlaca de Vídeo: NVIDIA GeForce RTX 4060 Ti com 8GB de memória GDDR6, suporte a Ray Tracing e DLSS 3.0 para gráficos de última geração.\nMemória RAM: 16GB DDR4, ideal para jogos modernos e multitarefa eficiente.\nArmazenamento: SSD M.2 NVMe de 1TB, proporcionando inicialização rápida e carregamento ágil de jogos e aplicativos.\nSistema Operacional: Windows 11 Home, pronto para uso imediato.\nDesign: Gabinete com painel lateral em vidro temperado e iluminação RGB, proporcionando visual moderno e estiloso.\nOutros: Sistema de refrigeração eficiente para manter temperaturas ideais durante sessões intensas de jogos.',
  },
   {
    id: '52',
    name: ' HM084, Intel Core i5, 16GB DDR3, SSD 480GB',
    price: 'R$ 800,99',
    image:     Hm1,
    info: 'Tipo: PC Gamer/desktop para desempenho intermediário em multitarefas e produtividade.\nProcessador: Intel Core i5, oferecendo bom desempenho para aplicações do dia a dia e jogos leves.\nMemória RAM: 16GB DDR3, garantindo execução eficiente de programas e multitarefa.\nArmazenamento: SSD de 480GB, proporcionando inicialização rápida e carregamento ágil de arquivos e aplicativos.\nSistema Operacional: Windows 10 Home, pronto para uso imediato.\nDesign: Gabinete compacto e funcional, com painel lateral em acrílico ou vidro.\nOutros: Sistema de refrigeração a ar eficiente para manter temperaturas adequadas durante o uso.',
  },
  {
    id: '54',
    name: ' HM764, AMD Ryzen 3 5300G, 16GB DDR4, SSD 480GB',
    price: 'R$ 1500,60',
    image:
      Hm3,
    info: 'Tipo: PC Gamer/desktop para desempenho intermediário em multitarefas e produtividade.\nProcessador: AMD Ryzen 3 5300G, 4 núcleos e 8 threads, oferecendo bom desempenho para jogos leves e tarefas diárias.\nMemória RAM: 16GB DDR4, garantindo execução eficiente de programas e multitarefa.\nArmazenamento: SSD de 480GB, proporcionando inicialização rápida e carregamento ágil de arquivos e aplicativos.\nSistema Operacional: Windows 11 Home, pronto para uso imediato.\nDesign: Gabinete compacto e funcional, com painel lateral em acrílico ou vidro.\nOutros: Sistema de refrigeração a ar eficiente para manter temperaturas adequadas durante o uso.',
  },
   {
    id: '42',
    name: 'Luwu II, Intel i7-12700K, GeForce RTX 5060 Ti 8GB, 16GB DDR5',
    price: 'R$ 12.766,38',
    image: PC1,
    info: 'Processador: Intel Core i7-12700K, alto desempenho para jogos e multitarefas.\n Placa de vídeo: GeForce RTX 5060 Ti 8GB, excelente para rodar jogos atuais com qualidade gráfica elevada.\n Memória: 16GB DDR5, oferecendo velocidade e estabilidade.\n Armazenamento: SSD M.2 de 1TB, rápido e com amplo espaço para jogos e programas.\n Design: Gabinete moderno com iluminação RGB, ideal para setups gamers.\n Outros: PC completo e potente, indicado para quem busca alto desempenho em games e produtividade.'
,
  },
  {
    id: '47',
    name: 'AMD Ryzen 5 5600XT, Radeon RX 7800 XT 16GB, 16GB DDR4',
    price: 'R$ 6.929,98',
    image: PC6,
    info: 'Tipo: PC Gamer montado para alto desempenho em jogos e multitarefas.\nProcessador: AMD Ryzen 5 5600XT, 6 núcleos e 12 threads, oferecendo bom desempenho em jogos e produtividade.\nPlaca de Vídeo: AMD Radeon RX 7800 XT com 16GB de memória GDDR6, suporte a Ray Tracing e FidelityFX para gráficos de alta qualidade.\nMemória RAM: 16GB DDR4, ideal para jogos modernos e multitarefa eficiente.\nArmazenamento: SSD M.2 NVMe de 1TB, proporcionando inicialização rápida e carregamento ágil de jogos e aplicativos.\nSistema Operacional: Windows 11 Home, pronto para uso imediato.\nDesign: Gabinete Pichau com painel lateral em vidro temperado e iluminação RGB, proporcionando visual moderno e estiloso.\nOutros: Sistema de refrigeração eficiente com cooler a ar ou líquido, mantendo temperaturas ideais durante sessões intensas de jogos.'
,
  },
      {
    id: '60',
    name: 'HM964, Intel Core i7, Radeon RX 550 2GB, 16GB DDR3',
    price: 'R$ 1599,99',
    image:
      Hm9,
    info: 'Tipo: PC Gamer/desktop para desempenho intermediário em multitarefas e jogos leves.\nProcessador: Intel Core i7, oferecendo bom desempenho para aplicações modernas e produtividade diária.\nPlaca de Vídeo: AMD Radeon RX 550 com 2GB de memória GDDR5, adequada para jogos leves e tarefas gráficas básicas.\nMemória RAM: 16GB DDR3, garantindo execução eficiente de programas e multitarefa.\nArmazenamento: SSD de 240GB, proporcionando inicialização rápida e carregamento ágil de arquivos e aplicativos.\nSistema Operacional: Windows 10 Home, pronto para uso imediato.\nDesign: Gabinete compacto e funcional, com painel lateral em acrílico ou vidro.\nOutros: Sistema de refrigeração a ar eficiente para manter temperaturas adequadas durante o uso.',
  },
  {
    id: '48',
    name: 'Hildr IV, Intel i3-14100, GeForce RTX 5060 8GB, 16GB DDR4',
    price: 'R$ 5.087,63',
    image: PC7,
    info: 'Tipo: PC Gamer montado para bom desempenho em jogos e multitarefas.\nProcessador: Intel Core i3-14100, 6 núcleos (4 P-cores + 2 E-cores) e 8 threads, oferecendo desempenho eficiente para jogos e aplicações do dia a dia.\nPlaca de Vídeo: NVIDIA GeForce RTX 5060 com 8GB de memória GDDR6, suporte a Ray Tracing e DLSS para gráficos modernos.\nMemória RAM: 16GB DDR4, ideal para jogos e multitarefa.\nArmazenamento: SSD M.2 NVMe de 1TB, proporcionando inicialização rápida e carregamento ágil de jogos e aplicativos.\nSistema Operacional: Windows 11 Home, pronto para uso imediato.\nDesign: Gabinete Pichau com painel lateral em vidro temperado e iluminação RGB, proporcionando visual moderno e estiloso.\nOutros: Sistema de refrigeração eficiente para manter temperaturas ideais durante sessões intensas de jogos.'
,
  },
   {
    id: '58',
    name: 'HM788, Intel Core I5-12400F, GT 610 2GB, 8GB DDR4',
    price: 'R$ 1853,99',
    image:
      Hm7,
    info: 'Tipo: PC Gamer/desktop para desempenho intermediário em multitarefas e aplicações básicas.\nProcessador: Intel Core i5-12400F, 6 núcleos e 12 threads, oferecendo bom desempenho para tarefas do dia a dia e jogos leves.\nPlaca de Vídeo: NVIDIA GT 610 com 2GB de memória, adequada para aplicações básicas e jogos muito leves.\nMemória RAM: 8GB DDR4, garantindo execução eficiente de programas e multitarefa moderada.\nArmazenamento: SSD de 240GB, proporcionando inicialização rápida e carregamento ágil de arquivos e aplicativos.\nSistema Operacional: Windows 10 Home, pronto para uso imediato.\nDesign: Gabinete compacto e funcional, com painel lateral em acrílico ou vidro.\nOutros: Sistema de refrigeração a ar eficiente para manter temperaturas adequadas durante o uso.',
  },
];

const products_x = [
  {
    id: '42',
    name: 'Luwu II, Intel i7-12700K, GeForce RTX 5060 Ti 8GB, 16GB DDR5',
    price: 'R$ 12.766,38',
    image: PC1,
    info: 'Processador: Intel Core i7-12700K, alto desempenho para jogos e multitarefas.\n Placa de vídeo: GeForce RTX 5060 Ti 8GB, excelente para rodar jogos atuais com qualidade gráfica elevada.\n Memória: 16GB DDR5, oferecendo velocidade e estabilidade.\n Armazenamento: SSD M.2 de 1TB, rápido e com amplo espaço para jogos e programas.\n Design: Gabinete moderno com iluminação RGB, ideal para setups gamers.\n Outros: PC completo e potente, indicado para quem busca alto desempenho em games e produtividade.'
,
  },
    {
    id: '43',
    name: 'Oazehell VIII, AMD Ryzen 5 5500X3D, GeForce RTX 4060 Ti 8GB, 16GB DDR4',
    price: 'R$ 5.517,42',
    image: PC2,
    info: 'Tipo: PC Gamer montado para alto desempenho em jogos e multitarefas.\nProcessador: AMD Ryzen 5 5500X3D, 6 núcleos e 12 threads, com tecnologia 3D V-Cache para desempenho superior em jogos.\nPlaca de Vídeo: NVIDIA GeForce RTX 4060 Ti com 8GB de memória GDDR6, suporte a Ray Tracing e DLSS 3.0 para gráficos de última geração.\nMemória RAM: 16GB DDR4, ideal para jogos modernos e multitarefa eficiente.\nArmazenamento: SSD M.2 NVMe de 1TB, proporcionando inicialização rápida e carregamento ágil de jogos e aplicativos.\nSistema Operacional: Windows 11 Home, pronto para uso imediato.\nDesign: Gabinete com painel lateral em vidro temperado e iluminação RGB, proporcionando visual moderno e estiloso.\nOutros: Sistema de refrigeração eficiente para manter temperaturas ideais durante sessões intensas de jogos.',
  },
  {
    id: '44',
    name: 'Geras VII, Intel i7-12700F, Radeon RX 7600 8GB, 16GB DDR5',
    price: 'R$ 6.299,96',
    image: PC3,
    info: 'Tipo: PC Gamer montado para alto desempenho em jogos e multitarefas.\nProcessador: Intel Core i7-12700F, 12 núcleos (8 P-cores + 4 E-cores) e 20 threads, com suporte a Turbo Boost para desempenho superior.\nPlaca de Vídeo: AMD Radeon RX 7600 com 8GB de memória GDDR6, suporte a Ray Tracing e FidelityFX Super Resolution para gráficos de última geração.\nMemória RAM: 16GB DDR5, ideal para jogos modernos e multitarefa eficiente.\nArmazenamento: SSD M.2 NVMe de 1TB, proporcionando inicialização rápida e carregamento ágil de jogos e aplicativos.\nSistema Operacional: Windows 11 Home, pronto para uso imediato.\nDesign: Gabinete Mancer CV500L com painel lateral em vidro temperado e iluminação RGB, proporcionando visual moderno e estiloso.\nOutros: Sistema de refrigeração eficiente com Water Cooler Spartel V2 240mm ARGB para manter temperaturas ideais durante sessões intensas de jogos.'
  },
  
  {
    id: '45',
    name: 'Luwu III, Intel i7-12700K, GeForce RTX 4070 Super 12GB, 16GB DDR5',
    price: 'R$ 10.411,04',
    image: PC4,
    info: 'Tipo: PC Gamer montado para alto desempenho em jogos e multitarefas.\nProcessador: Intel Core i7-12700K, 12 núcleos (8 P-cores + 4 E-cores) e 20 threads, com suporte a Turbo Boost para desempenho superior.\nPlaca de Vídeo: NVIDIA GeForce RTX 4070 Super com 12GB de memória GDDR6, suporte a Ray Tracing e DLSS 3.0 para gráficos de última geração.\nMemória RAM: 16GB DDR5 RGB, ideal para jogos modernos e multitarefa eficiente.\nArmazenamento: SSD M.2 NVMe de 1TB, proporcionando inicialização rápida e carregamento ágil de jogos e aplicativos.\nSistema Operacional: Windows 10 Home (versão Trial).\nDesign: Gabinete Pichau Pouter 4 com painel lateral em vidro temperado e iluminação ARGB, proporcionando visual moderno e estiloso.\nOutros: Sistema de refrigeração eficiente com Water Cooler Spartel V2 240mm ARGB para manter temperaturas ideais durante sessões intensas de jogos.',
  },
  {
    id: '46',
    name: 'Afrodite, AMD Ryzen 7 7700X, Radeon RX 9070 XT 16GB, 32GB DDR5',
    price: 'R$ 11.999,32',
    image: PC5,
    info: 'Tipo: PC Gamer montado para alto desempenho em jogos e multitarefas.\nProcessador: AMD Ryzen 7 7700X, 8 núcleos e 16 threads, com tecnologia avançada para alto desempenho em jogos e aplicações pesadas.\nPlaca de Vídeo: AMD Radeon RX 9070 XT com 16GB de memória GDDR6, suporte a Ray Tracing e FidelityFX Super Resolution para gráficos de última geração.\nMemória RAM: 32GB DDR5, ideal para jogos modernos, streaming e multitarefa intensa.\nArmazenamento: SSD M.2 NVMe de 1TB, proporcionando inicialização rápida e carregamento ágil de jogos e aplicativos.\nSistema Operacional: Windows 11 Home, pronto para uso imediato.\nDesign: Gabinete Pichau com painel lateral em vidro temperado e iluminação ARGB, proporcionando visual moderno e estiloso.\nOutros: Sistema de refrigeração eficiente com Water Cooler ARGB para manter temperaturas ideais durante sessões intensas de jogos.'
,
  },
  {
    id: '47',
    name: 'AMD Ryzen 5 5600XT, Radeon RX 7800 XT 16GB, 16GB DDR4',
    price: 'R$ 6.929,98',
    image: PC6,
    info: 'Tipo: PC Gamer montado para alto desempenho em jogos e multitarefas.\nProcessador: AMD Ryzen 5 5600XT, 6 núcleos e 12 threads, oferecendo bom desempenho em jogos e produtividade.\nPlaca de Vídeo: AMD Radeon RX 7800 XT com 16GB de memória GDDR6, suporte a Ray Tracing e FidelityFX para gráficos de alta qualidade.\nMemória RAM: 16GB DDR4, ideal para jogos modernos e multitarefa eficiente.\nArmazenamento: SSD M.2 NVMe de 1TB, proporcionando inicialização rápida e carregamento ágil de jogos e aplicativos.\nSistema Operacional: Windows 11 Home, pronto para uso imediato.\nDesign: Gabinete Pichau com painel lateral em vidro temperado e iluminação RGB, proporcionando visual moderno e estiloso.\nOutros: Sistema de refrigeração eficiente com cooler a ar ou líquido, mantendo temperaturas ideais durante sessões intensas de jogos.'
,
  },
  {
    id: '48',
    name: 'Hildr IV, Intel i3-14100, GeForce RTX 5060 8GB, 16GB DDR4',
    price: 'R$ 5.087,63',
    image: PC7,
    info: 'Tipo: PC Gamer montado para bom desempenho em jogos e multitarefas.\nProcessador: Intel Core i3-14100, 6 núcleos (4 P-cores + 2 E-cores) e 8 threads, oferecendo desempenho eficiente para jogos e aplicações do dia a dia.\nPlaca de Vídeo: NVIDIA GeForce RTX 5060 com 8GB de memória GDDR6, suporte a Ray Tracing e DLSS para gráficos modernos.\nMemória RAM: 16GB DDR4, ideal para jogos e multitarefa.\nArmazenamento: SSD M.2 NVMe de 1TB, proporcionando inicialização rápida e carregamento ágil de jogos e aplicativos.\nSistema Operacional: Windows 11 Home, pronto para uso imediato.\nDesign: Gabinete Pichau com painel lateral em vidro temperado e iluminação RGB, proporcionando visual moderno e estiloso.\nOutros: Sistema de refrigeração eficiente para manter temperaturas ideais durante sessões intensas de jogos.'
,
  },
  {
    id: '49',
    name: 'Highflyer, Intel Core Ultra 9 285K, GeForce RTX 5090 32GB, 32GB DDR5',
    price: 'R$ 28.399,97',
    image: PC8,
    info: 'Tipo: PC Gamer montado para alto desempenho em jogos, criação de conteúdo e multitarefas pesadas.\nProcessador: Intel Core Ultra 9 285K, com múltiplos núcleos e threads, oferecendo desempenho extremo para jogos e aplicações profissionais.\nPlaca de Vídeo: NVIDIA GeForce RTX 5090 com 32GB de memória GDDR6X, suporte a Ray Tracing e DLSS 3.0 para gráficos de última geração.\nMemória RAM: 32GB DDR5, ideal para jogos modernos, streaming, edição de vídeo e multitarefa intensa.\nArmazenamento: SSD M.2 NVMe de 2TB, proporcionando inicialização rápida e carregamento ágil de jogos, aplicativos e arquivos pesados.\nSistema Operacional: Windows 11 Pro, pronto para uso imediato.\nDesign: Gabinete Highflyer com painel lateral em vidro temperado e iluminação ARGB, proporcionando visual moderno e sofisticado.\nOutros: Sistema de refrigeração avançado com Water Cooler ARGB, garantindo temperaturas ideais mesmo em sessões intensas de uso.',
  },
  {
    id: '50',
    name: ' GM-026, Intel Core i7, Intel ARC A310 4GB, 16GB DDR3, SSD 480GB',
    price: 'R$ 1.699,98',
    image: PC9,
    info: 'Tipo: PC Gamer montado para desempenho intermediário em jogos e tarefas diárias.\nProcessador: Intel Core i7, oferecendo bom desempenho para aplicações modernas e multitarefa.\nPlaca de Vídeo: Intel ARC A310 com 4GB de memória, ideal para jogos leves e produtividade gráfica.\nMemória RAM: 16GB DDR3, garantindo execução eficiente de jogos e programas.\nArmazenamento: SSD de 480GB, proporcionando inicialização rápida e carregamento ágil de aplicativos.\nSistema Operacional: Windows 10 Home, pronto para uso imediato.\nDesign: Gabinete compacto com painel lateral em acrílico ou vidro, visual clean e funcional.\nOutros: Sistema de refrigeração a ar eficiente para manter temperaturas adequadas durante o uso.',
  },
  {
    id: '51',
    name: 'Botis II, Intel i3-13100, Radeon RX 580 8GB, 16GB DDR4, SSD 480GB',
    price: 'R$ 2.538,55',
    image: PC10,
    info: 'Tipo: PC Gamer montado para desempenho intermediário em jogos e multitarefas.\nProcessador: Intel Core i3-13100, 4 núcleos e 8 threads, ideal para jogos leves e produtividade diária.\nPlaca de Vídeo: AMD Radeon RX 580 com 8GB de memória GDDR5, oferecendo bom desempenho em jogos em 1080p.\nMemória RAM: 16GB DDR4, garantindo execução eficiente de jogos e programas.\nArmazenamento: SSD de 480GB, proporcionando inicialização rápida e carregamento ágil de jogos e aplicativos.\nSistema Operacional: Windows 11 Home, pronto para uso imediato.\nDesign: Gabinete compacto com painel lateral em acrílico ou vidro, visual clean e funcional.\nOutros: Sistema de refrigeração a ar eficiente para manter temperaturas adequadas durante o uso.',
  },
];

const products_y = [
  {
    id: '52',
    name: ' HM084, Intel Core i5, 16GB DDR3, SSD 480GB',
    price: 'R$ 800,99',
    image:     Hm1,
    info: 'Tipo: PC Gamer/desktop para desempenho intermediário em multitarefas e produtividade.\nProcessador: Intel Core i5, oferecendo bom desempenho para aplicações do dia a dia e jogos leves.\nMemória RAM: 16GB DDR3, garantindo execução eficiente de programas e multitarefa.\nArmazenamento: SSD de 480GB, proporcionando inicialização rápida e carregamento ágil de arquivos e aplicativos.\nSistema Operacional: Windows 10 Home, pronto para uso imediato.\nDesign: Gabinete compacto e funcional, com painel lateral em acrílico ou vidro.\nOutros: Sistema de refrigeração a ar eficiente para manter temperaturas adequadas durante o uso.',
  },
    {
    id: '53',
    name: 'HD700, Intel Core i7, 16GB DDR3, SSD 480GB ',
    price: 'R$ 1050,99',
    image:
      Hm2,
    info: 'Tipo: PC Gamer/desktop para desempenho intermediário em multitarefas e produtividade.\nProcessador: Intel Core i7, oferecendo bom desempenho para aplicações modernas e jogos leves.\nMemória RAM: 16GB DDR3, garantindo execução eficiente de programas e multitarefa.\nArmazenamento: SSD de 480GB, proporcionando inicialização rápida e carregamento ágil de arquivos e aplicativos.\nSistema Operacional: Windows 10 Home, pronto para uso imediato.\nDesign: Gabinete compacto e funcional, com painel lateral em acrílico ou vidro.\nOutros: Sistema de refrigeração a ar eficiente para manter temperaturas adequadas durante o uso.',
  },
    {
    id: '54',
    name: ' HM764, AMD Ryzen 3 5300G, 16GB DDR4, SSD 480GB',
    price: 'R$ 1500,60',
    image:
      Hm3,
    info: 'Tipo: PC Gamer/desktop para desempenho intermediário em multitarefas e produtividade.\nProcessador: AMD Ryzen 3 5300G, 4 núcleos e 8 threads, oferecendo bom desempenho para jogos leves e tarefas diárias.\nMemória RAM: 16GB DDR4, garantindo execução eficiente de programas e multitarefa.\nArmazenamento: SSD de 480GB, proporcionando inicialização rápida e carregamento ágil de arquivos e aplicativos.\nSistema Operacional: Windows 11 Home, pronto para uso imediato.\nDesign: Gabinete compacto e funcional, com painel lateral em acrílico ou vidro.\nOutros: Sistema de refrigeração a ar eficiente para manter temperaturas adequadas durante o uso.',
  },
    {
    id: '55',
    name: 'HM759, AMD Ryzen 5 3400G, 8GB DDR4, SSD 240GB',
    price: 'R$ 1562,33',
    image:
      Hm4,
    info: 'Tipo: PC Gamer/desktop para desempenho intermediário em multitarefas e produtividade.\nProcessador: AMD Ryzen 5 3400G, 4 núcleos e 8 threads, oferecendo bom desempenho para jogos leves e tarefas do dia a dia.\nMemória RAM: 8GB DDR4, garantindo execução eficiente de programas e multitarefa.\nArmazenamento: SSD de 240GB, proporcionando inicialização rápida e carregamento ágil de arquivos e aplicativos.\nSistema Operacional: Windows 11 Home, pronto para uso imediato.\nDesign: Gabinete compacto e funcional, com painel lateral em acrílico ou vidro.\nOutros: Sistema de refrigeração a ar eficiente para manter temperaturas adequadas durante o uso.',
  },
    {
    id: '56',
    name: 'HM782, Intel Core i3, 8GB DDR3, SSD 120GB',
    price: 'R$ 600,99',
    image:
      Hm5,
    info: 'Tipo: PC Gamer/desktop para tarefas básicas e produtividade diária.\nProcessador: Intel Core i3, oferecendo desempenho adequado para navegação, aplicativos de escritório e jogos leves.\nMemória RAM: 8GB DDR3, garantindo execução eficiente de programas básicos.\nArmazenamento: SSD de 120GB, proporcionando inicialização rápida e carregamento ágil de arquivos e aplicativos.\nSistema Operacional: Windows 10 Home, pronto para uso imediato.\nDesign: Gabinete compacto e funcional, com painel lateral em acrílico ou vidro.\nOutros: Sistema de refrigeração a ar eficiente para manter temperaturas adequadas durante o uso.',
  },  {
    id: '57',
    name: 'HM751, Intel Core i3, 16GB DDR3, SSD 240GB',
    price: 'R$ 850,56',
    image:
      Hm6,
    info: 'Tipo: PC Gamer/desktop para desempenho intermediário em multitarefas e produtividade.\nProcessador: Intel Core i3, oferecendo bom desempenho para tarefas do dia a dia e jogos leves.\nMemória RAM: 16GB DDR3, garantindo execução eficiente de programas e multitarefa.\nArmazenamento: SSD de 240GB, proporcionando inicialização rápida e carregamento ágil de arquivos e aplicativos.\nSistema Operacional: Windows 10 Home, pronto para uso imediato.\nDesign: Gabinete compacto e funcional, com painel lateral em acrílico ou vidro.\nOutros: Sistema de refrigeração a ar eficiente para manter temperaturas adequadas durante o uso.',
  },
    {
    id: '58',
    name: 'HM788, Intel Core I5-12400F, GT 610 2GB, 8GB DDR4',
    price: 'R$ 1853,99',
    image:
      Hm7,
    info: 'Tipo: PC Gamer/desktop para desempenho intermediário em multitarefas e aplicações básicas.\nProcessador: Intel Core i5-12400F, 6 núcleos e 12 threads, oferecendo bom desempenho para tarefas do dia a dia e jogos leves.\nPlaca de Vídeo: NVIDIA GT 610 com 2GB de memória, adequada para aplicações básicas e jogos muito leves.\nMemória RAM: 8GB DDR4, garantindo execução eficiente de programas e multitarefa moderada.\nArmazenamento: SSD de 240GB, proporcionando inicialização rápida e carregamento ágil de arquivos e aplicativos.\nSistema Operacional: Windows 10 Home, pronto para uso imediato.\nDesign: Gabinete compacto e funcional, com painel lateral em acrílico ou vidro.\nOutros: Sistema de refrigeração a ar eficiente para manter temperaturas adequadas durante o uso.',
  },
    {
    id: '59',
    name: 'HM091, Intel Core i5-10400F, Geforce GT 610 2GB, 16GB DDR4',
    price: 'R$ 1653,11',
    image:
      Hm8,
    info: 'Tipo: PC Gamer/desktop para desempenho intermediário em multitarefas e aplicações básicas.\nProcessador: Intel Core i5-10400F, 6 núcleos e 12 threads, oferecendo bom desempenho para tarefas do dia a dia e jogos leves.\nPlaca de Vídeo: NVIDIA GT 610 com 2GB de memória, adequada para aplicações básicas e jogos muito leves.\nMemória RAM: 16GB DDR4, garantindo execução eficiente de programas e multitarefa.\nArmazenamento: SSD de 240GB, proporcionando inicialização rápida e carregamento ágil de arquivos e aplicativos.\nSistema Operacional: Windows 10 Home, pronto para uso imediato.\nDesign: Gabinete compacto e funcional, com painel lateral em acrílico ou vidro.\nOutros: Sistema de refrigeração a ar eficiente para manter temperaturas adequadas durante o uso.',
  },
    {
    id: '60',
    name: 'HM964, Intel Core i7, Radeon RX 550 2GB, 16GB DDR3',
    price: 'R$ 1599,99',
    image:
      Hm9,
    info: 'Tipo: PC Gamer/desktop para desempenho intermediário em multitarefas e jogos leves.\nProcessador: Intel Core i7, oferecendo bom desempenho para aplicações modernas e produtividade diária.\nPlaca de Vídeo: AMD Radeon RX 550 com 2GB de memória GDDR5, adequada para jogos leves e tarefas gráficas básicas.\nMemória RAM: 16GB DDR3, garantindo execução eficiente de programas e multitarefa.\nArmazenamento: SSD de 240GB, proporcionando inicialização rápida e carregamento ágil de arquivos e aplicativos.\nSistema Operacional: Windows 10 Home, pronto para uso imediato.\nDesign: Gabinete compacto e funcional, com painel lateral em acrílico ou vidro.\nOutros: Sistema de refrigeração a ar eficiente para manter temperaturas adequadas durante o uso.',
  },
  
];

export function Computadores() {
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
        <Image source={  item.image } style={styles.image} />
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
        <Text style={styles.title}>Computadores</Text>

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
        <Text style={styles.subtitle}>PC Gamer</Text>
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
        <Text style={styles.subtitle}>PC Escritorio</Text>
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