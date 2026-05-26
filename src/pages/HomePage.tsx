import { useState, useCallback } from 'react';
import Header from '@/components/Header';
import CategoryTabs from '@/components/CategoryTabs';
import HeroSection from '@/sections/HeroSection';
import FeaturedSection from '@/sections/FeaturedSection';
import MenuSection from '@/sections/MenuSection';
import Footer from '@/components/Footer';
import ProductModal from '@/components/ProductModal';
import MobileBottomBar from '@/components/MobileBottomBar';
import ThemeSwitcher from '@/components/ThemeSwitcher';
import MainLayout from '@/layouts/MainLayout';
import { useCart } from '@/hooks/useCart';
import { useSearch } from '@/hooks/useSearch';
import { useTheme } from '@/hooks/useTheme';
import { products } from '@/data/products';
import type { Product } from '@/types';

export default function HomePage() {
  const { theme, currentTheme, setTheme, allThemes } = useTheme();
  const { items, addedMap, addItem, removeItem, clearCart, totalItems, totalPrice } = useCart();
  const { searchQuery, setSearchQuery, activeCategory, setActiveCategory, filteredProducts, featuredProducts } =
    useSearch(products);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartExpanded, setIsCartExpanded] = useState(false);

  const handleOpenModal = useCallback((product: Product) => {
    setSelectedProduct(product);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null);
  }, []);

  const handleAddToCart = useCallback(
    (product: Product) => {
      addItem(product);
    },
    [addItem]
  );

  const displayProducts =
    searchQuery || activeCategory !== 'All Menu' ? filteredProducts : featuredProducts;

  return (
    <MainLayout theme={theme}>
      <Header
        theme={theme}
        cartCount={totalItems}
        onCartClick={() => setIsCartExpanded(!isCartExpanded)}
      />

      <main className="pb-24 md:pb-0">
        <HeroSection theme={theme} searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        <CategoryTabs
          theme={theme}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <FeaturedSection
          theme={theme}
          products={displayProducts}
          addedMap={addedMap}
          onAddToCart={handleAddToCart}
          onOpenModal={handleOpenModal}
        />

        <MenuSection theme={theme} />

        <Footer theme={theme} />
      </main>

      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={handleCloseModal}
        theme={theme}
        isAdded={selectedProduct ? !!addedMap[selectedProduct.id] : false}
        onAddToCart={handleAddToCart}
      />

      <MobileBottomBar
        theme={theme}
        items={items}
        totalItems={totalItems}
        totalPrice={totalPrice}
        isExpanded={isCartExpanded}
        onToggleExpand={() => setIsCartExpanded(!isCartExpanded)}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
      />

      <ThemeSwitcher
        currentTheme={currentTheme}
        themes={allThemes}
        onThemeChange={setTheme}
      />
    </MainLayout>
  );
}
