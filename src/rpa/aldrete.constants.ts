import { CreateCategoryDto } from './create-category.dto';

export const ALDRETES: CreateCategoryDto[] = [
  {
    category: 'Consciência',
    label: 'Lúcido / Orientado',
    value: 2,
  },
  {
    category: 'Consciência',
    label: 'Desperta quando solicitado',
    value: 1,
  },
  {
    category: 'Consciência',
    label: 'Não responsivo',
    value: 0,
  },
  {
    category: 'Respiração',
    label: 'Respira ou tosse livremente',
    value: 2,
  },
  {
    category: 'Respiração',
    label: 'Dispneia ou limitação',
    value: 1,
  },
  {
    category: 'Respiração',
    label: 'Apneia',
    value: 0,
  },
  {
    category: 'Circulação',
    label: 'PA em 20% do nível pré-anestésico',
    value: 2,
  },
  {
    category: 'Circulação',
    label: 'PA em 20-49% do nível pré-anestésico',
    value: 1,
  },
  {
    category: 'Circulação',
    label: 'PA em 50% do nível pré-anestésico',
    value: 0,
  },
  {
    category: 'Atividade muscular',
    label: 'Movimenta os 4 membros',
    value: 2,
  },
  {
    category: 'Atividade muscular',
    label: 'Movimenta 2 membros',
    value: 1,
  },
  {
    category: 'Atividade muscular',
    label: 'Incapaz de mover membros',
    value: 0,
  },
  {
    category: 'Saturação de O2',
    label: '≥ 92% em ar',
    value: 2,
  },
  {
    category: 'Saturação de O2',
    label: '≥ 90% com CO2',
    value: 1,
  },
  {
    category: 'Saturação de O2',
    label: '< 90%',
    value: 0,
  },
];
