export interface Resource {
  id: string;
  title: string;
  description: string;
  href: string;
  format: 'Word' | 'PDF' | 'ZIP';
}