export const enumToLabel = (value: string): string => {
  const words = value.toLowerCase().replaceAll('_', ' ');

  return words.charAt(0).toUpperCase() + words.slice(1);
};
