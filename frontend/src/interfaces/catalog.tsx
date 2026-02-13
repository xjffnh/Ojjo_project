export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    price_with_discount: number;
    discount: number;
    image: string;
    category: {
        id: number;
        name: string;
    };
    brand: {
        id: number;
        name: string;
    };
    collection: {
        id: number;
        name: string;
    };
    sex: {
        id: number;
        name: string;
    };
    season: {
        id: number;
        name: string;
    };
    event: {
        id: number;
        name: string;
    };
    stock: number;
}

export type ProductsResponse = Product[];