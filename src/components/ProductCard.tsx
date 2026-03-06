import { Product } from "@/lib/api";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    // Generate a random match percentage for the "Similar AI Finds" look (e.g., 75% to 99%)
    const matchScore = Math.floor(Math.random() * (99 - 75 + 1)) + 75;

    return (
        <div className="w-full flex flex-col gap-3 group cursor-pointer animate-in fade-in zoom-in duration-500">

            {/* Image Container with Glow Hover */}
            <div className="w-full aspect-square rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 relative overflow-hidden flex items-center justify-center p-4 group-hover:border-primary/50 transition-colors shadow-sm group-hover:shadow-[0_0_15px_rgba(32,211,238,0.15)]">

                {/* Match Percentage Badge */}
                <div className="absolute top-2 right-2 bg-white/80 dark:bg-background-dark/80 backdrop-blur text-primary text-[10px] font-bold px-2 py-1 rounded-md border border-primary/30 z-10 transition-transform group-hover:scale-105">
                    {matchScore}% Match
                </div>

                {/* Product Image or Fallback */}
                <div className="w-full h-full flex items-center justify-center bg-transparent transition-transform duration-300 group-hover:scale-110">
                    {product.image_url ? (
                        <img
                            src={product.image_url}
                            alt={product.name}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                                // Fallback if image fails to load
                                (e.target as HTMLImageElement).style.display = 'none';
                                (e.target as HTMLImageElement).parentElement?.querySelector('.fallback-icon')?.classList.remove('hidden');
                            }}
                        />
                    ) : null}
                    <span className={`material-symbols-outlined text-6xl opacity-50 text-slate-300 dark:text-slate-700 fallback-icon ${product.image_url ? 'hidden' : ''}`}>
                        shopping_bag
                    </span>
                </div>
            </div>

            {/* Product Details Section */}
            <div className="flex flex-col flex-grow px-1">
                <h4 className="text-slate-900 dark:text-slate-200 font-medium line-clamp-2 min-h-[48px] leading-tight mb-2 group-hover:text-primary transition-colors">
                    {product.name}
                </h4>

                <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-100 dark:border-slate-800/50">
                    <span className="text-primary font-mono font-bold text-lg">
                        {product.price_mad} MAD
                    </span>
                    {product.rating && (
                        <div className="flex items-center gap-1 text-xs text-amber-500 font-medium bg-amber-500/10 px-1.5 py-0.5 rounded">
                            <span className="material-symbols-outlined text-[12px]">star</span>
                            {product.rating}
                        </div>
                    )}
                </div>

                {/* Action Button */}
                <a
                    href={product.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 w-full flex items-center justify-center gap-2 h-10 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm hover:bg-primary dark:hover:bg-primary transition-all group-hover:shadow-[0_0_15px_rgba(32,211,238,0.3)]"
                    onClick={(e) => e.stopPropagation()}
                >
                    <span className="material-symbols-outlined text-[16px]">shopping_cart_checkout</span>
                    View Deal
                </a>
            </div>
        </div>
    );
}
