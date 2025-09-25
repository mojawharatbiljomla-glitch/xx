import React, { useState, useEffect } from 'react';
import { View } from './types';
import { CartProvider } from './context/CartContext';
import { AdminProvider, useAdmin } from './context/AdminContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import CartView from './components/CartView';
import CheckoutView from './components/CheckoutView';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import PageView from './components/PageView';

const AppContent: React.FC = () => {
  const [view, setView] = useState<View>({ type: 'home' });
  const { products, isLoggedIn } = useAdmin();

  const handleNavigate = (newView: View) => {
    window.scrollTo(0, 0);
    setView(newView);
  };

  useEffect(() => {
    // Redirect to login if user logs out while in the dashboard
    if (!isLoggedIn && view.type === 'admin-dashboard') {
      handleNavigate({ type: 'admin-login' });
    }
  }, [isLoggedIn, view.type]);
  
  const renderView = () => {
    switch (view.type) {
      case 'home':
        const productsToShow = view.category
          ? products.filter(p => p.category === view.category)
          : products;
        return <ProductList products={productsToShow} onProductClick={(product) => handleNavigate({ type: 'product', data: product })} />;
      case 'product':
        return <ProductDetail product={view.data} onBack={() => handleNavigate({ type: 'home' })} />;
      case 'cart':
        return <CartView onContinueShopping={() => handleNavigate({ type: 'home' })} onCheckout={() => handleNavigate({ type: 'checkout' })} />;
      case 'checkout':
        return <CheckoutView onBackToHome={() => handleNavigate({ type: 'home' })} />;
      case 'admin-login':
        return <AdminLogin onLoginSuccess={() => handleNavigate({ type: 'admin-dashboard' })} />;
      case 'admin-dashboard':
         // This view is handled by the main check below to prevent showing header/footer
        return <AdminDashboard navigateToStore={() => handleNavigate({ type: 'home' })} />;
       case 'page':
        return <PageView page={view.data} onBack={() => handleNavigate({ type: 'home' })} />;
      default:
        return <ProductList products={products} onProductClick={(product) => handleNavigate({ type: 'product', data: product })} />;
    }
  };
  
  // Render admin dashboard without header/footer if logged in
  if (isLoggedIn && view.type === 'admin-dashboard') {
    return <AdminDashboard navigateToStore={() => handleNavigate({ type: 'home' })} />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans" dir="rtl">
      <Header onNavigate={handleNavigate} />
      <main className="flex-grow container mx-auto px-4 py-8">
        {renderView()}
      </main>
      <Footer onNavigate={handleNavigate}/>
    </div>
  );
};


const App: React.FC = () => {
  return (
    <AdminProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AdminProvider>
  );
};


export default App;