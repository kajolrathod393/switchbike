type ClassInput = string | number | boolean | null | undefined;

export function cn(...inputs: ClassInput[]): string {
  return inputs.filter(Boolean).join(' ');
}
