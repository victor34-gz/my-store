export type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
    description: string;
    features: string[];
};

export type CartItem = {
    id: number;
    quantity: number;
};
