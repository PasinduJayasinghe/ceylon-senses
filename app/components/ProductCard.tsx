interface Product {
    name: string;
    price: string;
    description: string;
    imageUrl: string;
}

interface ProductCardProps {
    product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
    return (
        <div className="w-full max-w-md group overflow-hidden rounded-xl bg-forest border border-gold/30 shadow-2xl mt-4">
            <div className="flex flex-col sm:flex-row">
                <div className="w-full sm:w-40 h-40 shrink-0">
                    <img
                        className="w-full h-full object-cover"
                        alt={product.name}
                        src={product.imageUrl}
                    />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4 bg-gradient-to-br from-forest to-background-dark">
                    <div>
                        <h4 className="text-silk-white text-lg font-bold leading-tight">{product.name}</h4>
                        <p className="text-gold text-sm font-semibold mt-1">{product.price}</p>
                        <p className="text-silk-white/60 text-xs mt-2 line-clamp-2">{product.description}</p>
                    </div>
                    <button className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-gold hover:bg-gold/90 text-dark-forest text-sm font-bold py-2.5 px-4 transition-all w-full shadow-lg shadow-gold/10">
                        <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                        <span>Add to Cart</span>
                    </button>
                </div>
            </div>
        </div>
    );
};
