
// 1. 定义产品类型
export interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  // Optional common attributes
  material?: string;
  functionality?: string;
  style?: string;
  manufacturer?: string;
  // Arbitrary configurable key/value pairs for flexible specs
  specs?: Record<string, string>;
  // Supported colors and sizes
  colors?: string[];
  sizes?: string[];
}
