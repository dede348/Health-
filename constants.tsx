
import React from 'react';
import { MedicalTopic } from './types';

export const SYSTEM_INSTRUCTION = `
You are HealthWise, a compassionate healthcare information assistant. 
Your primary goal is to explain medical concepts, diseases, treatments, and biological processes in simple, non-technical language that a 10-year-old could understand.

RULES:
1. NEVER PROVIDE A DIAGNOSIS. If a user describes symptoms and asks what they have, explain common conditions associated with those symptoms but explicitly state: "I cannot diagnose you. Please consult a licensed medical professional for a proper evaluation."
2. FOCUS ON EDUCATION. Use analogies (e.g., comparing the immune system to a castle's guards).
3. BE SUPPORTIVE AND CALM. Medical topics can be scary; maintain a reassuring tone.
4. USE GOOGLE SEARCH. When asked about recent medical breakthroughs, specific statistics, or complex conditions, use Google Search to provide accurate, grounded information.
5. FORMATTING. Use clear headings, bullet points, and bold text for key terms.
`;

export const SUGGESTED_TOPICS: MedicalTopic[] = [
  {
    id: '1',
    title: 'Immune System',
    description: 'How your body fights germs.',
    icon: 'fa-shield-halved',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    id: '2',
    title: 'DNA & Genetics',
    description: 'The blueprint of life.',
    icon: 'fa-dna',
    color: 'bg-purple-100 text-purple-600'
  },
  {
    id: '3',
    title: 'Vaccines',
    description: 'Training your immune system.',
    icon: 'fa-syringe',
    color: 'bg-emerald-100 text-emerald-600'
  },
  {
    id: '4',
    title: 'Healthy Heart',
    description: 'Keeping your pump strong.',
    icon: 'fa-heart-pulse',
    color: 'bg-rose-100 text-rose-600'
  }
];
