export interface FilterOption {
  label: string;
  value: string | number;
}

export interface FilterField {
  key: string;
  label: string;
  type: 'text' | 'select' | 'date';
  placeholder?: string;
  options?: FilterOption[];
}
