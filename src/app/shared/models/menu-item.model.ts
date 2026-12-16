export interface MenuItem {
  id: string;
  image: string;
  name: string;
  price: number;
  displayPrice?: string;
  description?: string;
  categoryId?: string;
  available?: boolean;
  discountPercent?: number;
}
