import { Injectable } from '@nestjs/common';

type Item = {
  id: number;
  name: string;
  description: string;
  created_at: string; 
  updated_at: string; 
};

@Injectable()
export class AppService {
  getHello(): Item[] {
    const count = randomInt(20, 40); // cantidad aleatoria de elementos
    return Array.from({ length: count }, () => createRandomItem());
  }
}

function createRandomItem(): Item {
  const id = randomInt(1000, 9999);
  const name = `Item ${id}`;
  const description = randomSentence();
  // Fechas aleatorias en los últimos 30 días
  const created = randomDateInPastDays(30);
  // Asegura updated_at >= created_at
  const updated = new Date(created.getTime() + randomInt(0, 1000 * 60 * 60 * 24 * 7)); // hasta +7 días
  return {
    id,
    name,
    description,
    created_at: created.toISOString(),
    updated_at: updated.toISOString(),
  };
}

function randomInt(min: number, max: number): number {
  // [min, max] inclusivo
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomDateInPastDays(days: number): Date {
  const now = Date.now();
  const pastMs = randomInt(0, days * 24 * 60 * 60 * 1000);
  return new Date(now - pastMs);
}

function randomSentence(): string {
  const words = [
    'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
    'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
    'magna', 'aliqua', 'ut', 'enim', 'ad', 'minim', 'veniam',
  ];
  const len = randomInt(6, 12);
  const sentence = Array.from({ length: len }, () => words[randomInt(0, words.length - 1)]).join(' ');
  return sentence.charAt(0).toUpperCase() + sentence.slice(1) + '.';
}
