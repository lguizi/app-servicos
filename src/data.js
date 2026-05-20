export const currencies = {
  BRL: { code: 'BRL', name: 'Real', rate: 1 },
  USD: { code: 'USD', name: 'Dolar', rate: 5.12 },
  EUR: { code: 'EUR', name: 'Euro', rate: 5.54 },
  GBP: { code: 'GBP', name: 'Libra', rate: 6.41 },
};

export const planets = [
  {
    id: 1,
    nome: 'Mercurio',
    tipo: 'Planeta rochoso',
    distancia: '57,9 milhoes de km do Sol',
    descricao: 'E o planeta mais proximo do Sol e um dos menores do Sistema Solar.',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg',
  },
  {
    id: 2,
    nome: 'Venus',
    tipo: 'Planeta rochoso',
    distancia: '108,2 milhoes de km do Sol',
    descricao: 'Possui temperatura muito alta e uma atmosfera bastante densa.',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg',
  },
  {
    id: 3,
    nome: 'Terra',
    tipo: 'Planeta rochoso',
    distancia: '149,6 milhoes de km do Sol',
    descricao: 'E o planeta onde vivemos e possui agua em estado liquido.',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg',
  },
  {
    id: 4,
    nome: 'Marte',
    tipo: 'Planeta rochoso',
    distancia: '227,9 milhoes de km do Sol',
    descricao: 'Conhecido como planeta vermelho por causa da cor da superficie.',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg',
  },
  {
    id: 5,
    nome: 'Jupiter',
    tipo: 'Gigante gasoso',
    distancia: '778,5 milhoes de km do Sol',
    descricao: 'E o maior planeta do Sistema Solar e possui a Grande Mancha Vermelha.',
    imagem: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg',
  },
];

export const produtos = [
  {
    nome: 'Hamburguer',
    preco: 22,
    imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
  },
  {
    nome: 'Pizza',
    preco: 30,
    imagem: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
  },
  {
    nome: 'Hot Dog',
    preco: 18,
    imagem: 'https://images.unsplash.com/photo-1612392062798-38e2acfd909c?auto=format&fit=crop&w=800&q=80',
  },
];

export const bebidas = [
  {
    nome: 'Refrigerante',
    preco: 8,
    imagem: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=800&q=80',
  },
  {
    nome: 'Suco',
    preco: 7,
    imagem: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=800&q=80',
  },
  {
    nome: 'Agua',
    preco: 5,
    imagem: 'https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&w=800&q=80',
  },
];

export function formatMoney(value, currencyCode = 'BRL') {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: currencyCode,
  }).format(value);
}

export function formatDate(value) {
  return new Date(value).toLocaleString('pt-BR');
}
