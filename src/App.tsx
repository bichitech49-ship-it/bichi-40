import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { ProductGrid } from './components/ProductGrid';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistModal } from './components/WishlistModal';
import { StoreLocationSection } from './components/StoreLocationSection';
import { CustomQuoteModal } from './components/CustomQuoteModal';
import { FloatingWhatsAppWidget } from './components/FloatingWhatsAppWidget';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { PRODUCTS } from './data/products';
import { COMPANY_INFO } from './data/companyInfo';
import { Category, Product, CartItem, Order } from './types';
import { formatNaira } from './utils/whatsapp';

export default function App() {
  // LocalStorage initialization for Cart & Wishlist
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('bichtech_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bichtech_wishlist');
      return saved ? JSON.parse(saved) : ['mac-01', 'lap-01', 'gam-01'];
    } catch {
      return ['mac-01', 'lap-01'];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('bichtech_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // UI state
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState<boolean>(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState<boolean>(false);
  const [checkoutDeliveryMethod, setCheckoutDeliveryMethod] = useState<'pickup' | 'kaduna_delivery' | 'interstate'>('pickup');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('bichtech_cart', JSON.stringify(cartItems));
    } catch {}
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('bichtech_wishlist', JSON.stringify(wishlistIds));
    } catch {}
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem('bichtech_orders', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  // Featured products for hero spotlight
  const featuredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => p.featured);
  }, []);

  // Wishlisted product objects
  const wishlistProducts = useMemo(() => {
    return PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  }, [wishlistIds]);

  // Cart item IDs for fast lookup
  const cartItemIds = useMemo(() => {
    return cartItems.map((item) => item.product.id);
  }, [cartItems]);

  // Cart total & count
  const cartCount = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  const cartTotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cartItems]);

  // Cart Actions
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setToastMessage(`Added "${product.name}" to cart (${formatNaira(product.price * quantity)})`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    setToastMessage('Item removed from cart');
  };

  const handleClearCart = () => {
    setCartItems([]);
    setToastMessage('Cart cleared');
  };

  // Wishlist Actions
  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      if (prev.includes(product.id)) {
        setToastMessage(`Removed "${product.name}" from wishlist`);
        return prev.filter((id) => id !== product.id);
      } else {
        setToastMessage(`Saved "${product.name}" to wishlist`);
        return [...prev, product.id];
      }
    });
  };

  const handleRemoveFromWishlist = (productId: string) => {
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
    setToastMessage('Removed from wishlist');
  };

  // Navigation handlers
  const handleSelectCategory = (cat: Category) => {
    setActiveCategory(cat);
    // Smooth scroll to catalog
    const catalogElement = document.getElementById('catalog-section');
    if (catalogElement) {
      catalogElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenStoreInfo = () => {
    const storeElement = document.getElementById('store-location');
    if (storeElement) {
      storeElement.scrollIntoView({ behavior: 'smooth' });
    } else {
      setToastMessage(`📍 Visit Bichtech at ${COMPANY_INFO.address}`);
    }
  };

  const handleProceedToCheckout = (deliveryMethod: 'pickup' | 'kaduna_delivery' | 'interstate') => {
    setCheckoutDeliveryMethod(deliveryMethod);
    setIsCartOpen(false);
    setIsCheckoutModalOpen(true);
  };

  const handleOrderCompleted = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Header with Top-bar & Search & Nav */}
      <Header
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        cartCount={cartCount}
        cartTotal={cartTotal}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenStoreInfo={handleOpenStoreInfo}
        onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectProduct={setSelectedProduct}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* Hero Banner with Featured Spotlight */}
        <HeroBanner
          featuredProducts={featuredProducts}
          onSelectProduct={setSelectedProduct}
          onSelectCategory={handleSelectCategory}
          onOpenStoreInfo={handleOpenStoreInfo}
          onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
        />

        {/* Filterable & Searchable Product Grid */}
        <ProductGrid
          products={PRODUCTS}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onSelectProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
          cartItemIds={cartItemIds}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
          onOpenStoreInfo={handleOpenStoreInfo}
        />

        {/* Dedicated Physical Store & Map Section */}
        <StoreLocationSection
          onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
        />

      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenStoreInfo={handleOpenStoreInfo}
        onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
        onShowToast={(msg) => setToastMessage(msg)}
      />

      {/* Modals & Overlays */}
      <ProductQuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(prod, qty) => {
          handleAddToCart(prod, qty);
        }}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        isInCart={selectedProduct ? cartItemIds.includes(selectedProduct.id) : false}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        items={cartItems}
        initialDeliveryMethod={checkoutDeliveryMethod}
        onOrderCompleted={handleOrderCompleted}
      />

      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onAddToCart={handleAddToCart}
        onSelectProduct={setSelectedProduct}
      />

      <CustomQuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />

      {/* Floating WhatsApp Action Button & Mini Chat */}
      <FloatingWhatsAppWidget />

      {/* Toast Feedback Notification */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />

    </div>
  );
}
