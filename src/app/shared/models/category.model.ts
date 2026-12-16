import { MenuItem } from './menu-item.model';

export interface Category {
  id: string;
  name: string;
  icon: string;
  data: MenuItem[];
}
