import React, { useState, useRef, useEffect } from 'react';
import { Search, ShoppingCart, User, Menu, LogIn } from 'lucide-react';
import { CartItem } from '../types/Product';
import { User as UserType } from '../types/User';
import { Product } from '../types/Product';

interface HeaderProps {
  cartItems: CartItem[];
  onCartToggle: () => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  user: UserType | null;
  isAuthenticated: boolean;
  onLoginClick: () => void;
  onProfileClick: () => void;
  products: Product[];
}

export const Header: React.FC<HeaderProps> = ({ 
  cartItems, 
  onCartToggle, 
  searchTerm, 
  onSearchChange,
  user,
  isAuthenticated,
  onLoginClick,
  onProfileClick,
  products
}) => {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  // Filter products based on search term
  useEffect(() => {
    if (searchTerm.trim()) {
      const filtered = products.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      ).slice(0, 5); // Limit to 5 results
      setSearchResults(filtered);
      setShowSearchResults(true);
    } else {
      setSearchResults([]);
      setShowSearchResults(false);
    }
  }, [searchTerm, products]);

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchResultClick = (product: Product) => {
    setShowSearchResults(false);
    onSearchChange(''); // Clear search
  };


  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-xl font-medium text-gray-900">Adi Shankara Store</h1>
          </div>

          {/* Search Bar */}
          <div className="hidden md:block flex-1 max-w-lg mx-8" ref={searchRef}>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-md leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-gray-300 transition-colors"
                placeholder="Search products..."
              />
              
              {/* Search Results Dropdown */}
              {showSearchResults && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-md shadow-lg z-50 mt-1">
                  <div className="py-2">
                    {searchResults.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => handleSearchResultClick(product)}
                        className="flex items-center px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-10 h-10 object-cover rounded mr-3"
                        />
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-900">{product.name}</h4>
                          <p className="text-xs text-gray-500 truncate">{product.description}</p>
                          <p className="text-sm font-medium text-gray-900">₹{product.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {searchTerm && searchResults.length === 0 && (
                    <div className="px-4 py-3 text-sm text-gray-500">
                      No products found for "{searchTerm}"
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Navigation Icons */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <button 
                onClick={onProfileClick}
                className="flex items-center space-x-2 p-2 text-gray-500 hover:text-gray-700 transition-colors"
              >
                <User className="h-6 w-6" />
                <span className="hidden md:block text-sm font-medium">{user?.name}</span>
              </button>
            ) : (
              <button 
                onClick={onLoginClick}
                className="flex items-center space-x-2 p-2 text-gray-500 hover:text-gray-700 transition-colors"
              >
                <LogIn className="h-6 w-6" />
                <span className="hidden md:block text-sm font-medium">Login</span>
              </button>
            )}
            
            <button 
              onClick={onCartToggle}
              className="relative p-2 text-gray-500 hover:text-gray-700 transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <button className="md:hidden p-2 text-gray-500 hover:text-gray-700 transition-colors">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-4" ref={searchRef}>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-md leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-gray-300 transition-colors"
              placeholder="Search products..."
            />
            
            {/* Mobile Search Results Dropdown */}
            {showSearchResults && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-md shadow-lg z-50 mt-1">
                <div className="py-2">
                  {searchResults.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handleSearchResultClick(product)}
                      className="flex items-center px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-10 h-10 object-cover rounded mr-3"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">{product.name}</h4>
                        <p className="text-xs text-gray-500 truncate">{product.description}</p>
                        <p className="text-sm font-medium text-gray-900">₹{product.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {searchTerm && searchResults.length === 0 && (
                  <div className="px-4 py-3 text-sm text-gray-500">
                    No products found for "{searchTerm}"
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};