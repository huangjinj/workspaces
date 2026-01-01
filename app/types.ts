
// 1. 定义产品类型
interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
}

// 本地化资源接口定义
export interface Translation {
  header: {
    title: string;
  };
  companyIntro: {
    title: string;
    description: string;
  };
  productList: {
    title: string;
  };
  footer: {
    copyright: string;
    note: string;
  };
  currencySymbol: string;
  languageName: string;
}

// 语言资源映射类型
export type Translations = {
  [key: string]: Translation;
};

// 2. 定义Store状态类型
export type { Product };
