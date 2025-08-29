export type ColumnKeys =
  | 'title'
  | 'authorId'
  | 'createdAt'
  | 'updatedAt'
  | 'published'
  | 'action';

export type MediaColumnKeys =
  | 'url'
  | 'name'
  | 'createdAt'
  | 'updatedAt'
  | 'size'
  | 'action';

export type OrderBy = 'DESC' | 'ASC';

export type SelectOption = {
  value: string;
  label: string;
};

export type FormDataType = {
  file: File | null;
};
