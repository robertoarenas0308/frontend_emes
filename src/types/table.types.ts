import { RowData, TableFeatures } from '@tanstack/react-table';

declare module '@tanstack/react-table' {
  interface TableMeta<TFeatures extends TableFeatures, TData extends RowData> {
    onViewDetail?: (row: TData) => void;
    onEdit?: (row: TData) => void;
    onDelete?: (row: TData) => void;
    onClickAction?: (row: TData) => void;
    [key: string]: any;
  }
}

export interface AppTableMeta<TData> {
  onViewDetail?: (row: TData) => void;
  onEdit?: (row: TData) => void;
  onDelete?: (row: TData) => void;
  onClickAction?: (row: TData) => void;
  [key: string]: any;
}
