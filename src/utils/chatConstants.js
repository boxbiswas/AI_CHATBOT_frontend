export const MODEL_CATEGORIES = Object.freeze({
  GENERAL: 'GENERAL',
  SPORTS: 'SPORTS',
  FINANCE: 'FINANCE',
});

export const MODEL_OPTIONS = [
  {
    value: MODEL_CATEGORIES.GENERAL,
    label: 'General',
    description: 'Answers across everyday topics with selectable tone styles',
  },
  {
    value: MODEL_CATEGORIES.SPORTS,
    label: 'Sports',
    description: 'Sports questions only · Informative style',
  },
  {
    value: MODEL_CATEGORIES.FINANCE,
    label: 'Finance',
    description: 'Finance questions only · Informative style',
  },
];

export const CHAT_STYLES = Object.freeze({
  CASUAL: 'CASUAL',
  PROFESSIONAL: 'PROFESSIONAL',
  CREATIVE: 'CREATIVE',
  INFORMATIVE: 'INFORMATIVE',
  FRIENDLY: 'FRIENDLY',
  CONCISE: 'CONCISE',
  DETAILED: 'DETAILED',
});

export const GENERAL_STYLE_OPTIONS = [
  { value: CHAT_STYLES.CASUAL, label: 'Casual' },
  { value: CHAT_STYLES.PROFESSIONAL, label: 'Professional' },
  { value: CHAT_STYLES.CREATIVE, label: 'Creative' },
  { value: CHAT_STYLES.INFORMATIVE, label: 'Informative' },
  { value: CHAT_STYLES.FRIENDLY, label: 'Friendly' },
  { value: CHAT_STYLES.CONCISE, label: 'Concise' },
  { value: CHAT_STYLES.DETAILED, label: 'Detailed' },
];

export const RESTRICTED_MODELS = new Set([MODEL_CATEGORIES.SPORTS, MODEL_CATEGORIES.FINANCE]);

export const formatModelLabel = (model) =>
  MODEL_OPTIONS.find((item) => item.value === model)?.label || 'General';

export const formatStyleLabel = (style) =>
  GENERAL_STYLE_OPTIONS.find((item) => item.value === style)?.label || 'Informative';
