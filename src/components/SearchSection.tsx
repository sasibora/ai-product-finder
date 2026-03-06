"use client";

import { useState, useEffect } from "react";
import { smartSearch, Product } from "@/lib/api";
import { ProductCard } from "@/components/ProductCard";

const loadingSteps = [
    "Searching Google via Serper...",
    "Bypassing anti-bot protections...",
    "DeepSeek AI is analyzing products...",
];

export function SearchSection() {
    const [query, setQuery] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [loadingStepIndex, setLoadingStepIndex] = useState(0);
    const [products, setProducts] = useState<Product[]>([]);
    const [status, setStatus] = useState<"fresh" | "cached" | null>(null);
    const [hasSearched, setHasSearched] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isLoading) {
            interval = setInterval(() => {
                setLoadingStepIndex((prev) => Math.min(prev + 1, loadingSteps.length - 1));
            }, 4000);
        } else {
            setLoadingStepIndex(0);
        }
        return () => clearInterval(interval);
    }, [isLoading]);

    const handleSearch = async (e: React.FormEvent | string) => {
        if (typeof e !== "string") e.preventDefault();
        const searchQuery = typeof e === "string" ? e : query;
        if (!searchQuery.trim()) return;
        if (typeof e === "string") setQuery(e);

        setIsLoading(true);
        setHasSearched(false);
        setError(null);
        setProducts([]);
        setStatus(null);

        try {
            const response = await smartSearch(searchQuery);
            setProducts(response.data.products);
            setStatus(response.status);
        } catch (err: any) {
            setError(err?.message || "An error occurred while fetching the products.");
            console.error(err);
        } finally {
            setIsLoading(false);
            setHasSearched(true);
        }
    };

    return (
        <div className="flex min-h-[500px] flex-col gap-8 items-center justify-center relative">
            {/* Background Glow */}
            {!hasSearched && (
                <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20 pointer-events-none">
                    <div className="w-[600px] h-[600px] bg-gradient-to-tr from-primary/30 to-secondary/30 rounded-full blur-[120px]"></div>
                </div>
            )}

            {/* Hero Header */}
            {!hasSearched && !isLoading && (
                <div className="flex flex-col gap-4 text-center z-10 w-full max-w-2xl mx-auto">
                    <div className="inline-flex items-center justify-center self-center mb-2 px-3 py-1 rounded-full border border-secondary/30 bg-secondary/10 text-secondary gap-2">
                        <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
                        <span className="text-xs font-semibold tracking-wide uppercase">AI Active</span>
                    </div>
                    <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
                        Real-time Product Discovery
                    </h1>
                    <h2 className="text-text-muted text-lg sm:text-xl font-normal leading-relaxed max-w-xl mx-auto">
                        Experience futuristic shopping with AI. Search the quantum database for anything.
                    </h2>
                </div>
            )}

            {/* Cyber Search Input */}
            <div className={`w-full max-w-2xl z-10 mx-auto transition-all duration-500 ease-in-out ${hasSearched ? "mb-12" : "mt-4 relative group"}`}>
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-500 hidden md:block"></div>
                <form onSubmit={handleSearch} className="flex flex-col h-16 w-full relative">
                    <div className="flex w-full flex-1 items-stretch rounded-xl h-full shadow-2xl">
                        <div className="text-text-muted flex border border-border-dark bg-surface-dark items-center justify-center pl-4 rounded-l-xl border-r-0 transition-colors group-hover:text-primary">
                            <span className="material-symbols-outlined text-2xl">search</span>
                        </div>
                        <input
                            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden text-white focus:outline-0 focus:ring-0 border border-border-dark bg-surface-dark focus:border-border-dark h-full placeholder:text-text-muted px-4 rounded-r-none border-r-0 rounded-l-none border-l-0 text-lg font-normal leading-normal transition-colors"
                            placeholder="Ask AI to find products, compare prices, or discover trends..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            disabled={isLoading}
                        />
                        <div className="flex items-center justify-center rounded-r-xl border-l-0 border border-border-dark bg-surface-dark pr-2">
                            <button
                                type="submit"
                                disabled={isLoading || !query.trim()}
                                className="flex min-w-[100px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary hover:bg-primary/90 transition-colors text-background-dark text-base font-bold leading-normal disabled:opacity-50"
                            >
                                <span className="truncate">{isLoading ? "Searching..." : "Search"}</span>
                                {!isLoading && <span className="material-symbols-outlined ml-2 text-xl">arrow_forward</span>}
                            </button>
                        </div>
                    </div>
                </form>
            </div>

            {/* Suggested Queries */}
            {!hasSearched && !isLoading && (
                <div className="flex gap-4 p-4 flex-wrap justify-center mt-6 z-10">
                    <span className="text-sm text-text-muted">Try asking:</span>
                    <button onClick={() => handleSearch("Best mechanical keyboards under $100")} className="text-sm text-slate-300 hover:text-primary transition-colors hover:underline decoration-primary/50 underline-offset-4">
                        "Best mechanical keyboards under $100"
                    </button>
                    <button onClick={() => handleSearch("Neon desk lamps")} className="text-sm text-slate-300 hover:text-primary transition-colors hover:underline decoration-primary/50 underline-offset-4 hidden sm:block">
                        "Neon desk lamps"
                    </button>
                    <button onClick={() => handleSearch("Compare RTX 4070 prices")} className="text-sm text-slate-300 hover:text-primary transition-colors hover:underline decoration-primary/50 underline-offset-4 hidden md:block">
                        "Compare RTX 4070 prices"
                    </button>
                </div>
            )}

            {/* Cyberpunk Loading Screen */}
            {isLoading && (
                <div className="flex flex-col items-center justify-center py-20 gap-8 animate-in fade-in zoom-in duration-500 w-full">
                    <div className="relative">
                        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="material-symbols-outlined text-primary text-xl animate-pulse">memory</span>
                        </div>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <p className="text-primary font-mono text-sm uppercase tracking-widest font-bold">Establishing Node Connection</p>
                        <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white transition-opacity duration-300">
                            {loadingSteps[loadingStepIndex]}
                        </h3>
                    </div>
                </div>
            )}

            {/* Error State */}
            {error && !isLoading && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 dark:text-red-400 p-6 rounded-xl text-center max-w-2xl mx-auto w-full animate-in slide-in-from-bottom-4">
                    <span className="material-symbols-outlined text-4xl mb-2">warning</span>
                    <p className="font-medium text-lg">{error}</p>
                </div>
            )}

            {/* Empty State */}
            {!isLoading && hasSearched && products.length === 0 && !error && (
                <div className="text-center p-12 bg-surface-dark border border-border-dark rounded-2xl w-full max-w-2xl mx-auto animate-in fade-in group">
                    <span className="material-symbols-outlined text-5xl text-text-muted mb-4 group-hover:text-primary transition-colors">search_off</span>
                    <h3 className="text-xl font-bold text-white mb-2">No quantum matches found</h3>
                    <p className="text-text-muted">Adjust your parameters and query the matrix again.</p>
                </div>
            )}

            {/* Results Grid */}
            {!isLoading && products.length > 0 && (
                <div className="w-full animate-in slide-in-from-bottom-8 duration-700 mt-8">
                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-border-dark">
                        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">hub</span>
                            Similar AI Finds
                        </h2>
                        <div className="flex items-center gap-2 text-sm text-text-muted">
                            <span>Status:</span>
                            {status === "fresh" ? (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-green-500/30 bg-green-500/10 text-green-400 font-medium">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_5px_#22c55e]"></span> Live Scraped
                                </span>
                            ) : (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-500/30 bg-slate-500/10 text-slate-400 font-medium">
                                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span> Cached Data
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {products.map((product, i) => (
                            <ProductCard key={i} product={product} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
