import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-pattern-grid bg-gray-50 text-gray-600 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-medium text-gray-900 mb-4">Adi Shankara Store</h3>
            <p className="text-gray-500 mb-4">
              Your trusted partner for all academic needs. Quality products at affordable prices.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-medium mb-4 text-gray-900">Quick Links</h4>
            <ul className="space-y-2 text-gray-500">
              <li><a href="#" className="hover:text-gray-700 transition-colors">Records & Notebooks</a></li>
              <li><a href="#" className="hover:text-gray-700 transition-colors">Tutorial Book</a></li>
              <li><a href="#" className="hover:text-gray-700 transition-colors">A4 Sheets</a></li>
              <li><a href="#" className="hover:text-gray-700 transition-colors">Stationery</a></li>
              <li><a href="#" className="hover:text-gray-700 transition-colors">Adi Shankara Uniforms</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-base font-medium mb-4 text-gray-900">Customer Service</h4>
            <ul className="space-y-2 text-gray-500">
              <li><a href="#" className="hover:text-gray-700 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-gray-700 transition-colors">Return Policy</a></li>
              <li><a href="#" className="hover:text-gray-700 transition-colors">Track Your Order</a></li>
              <li><a href="#" className="hover:text-gray-700 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-base font-medium mb-4 text-gray-900">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-gray-500">+91 8593932543</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-gray-500">adishankara@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-gray-500">Adi Shankara Campus, Main building, 1st Floor</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-4 w-4 text-gray-400" />
                <span className="text-gray-500">Mon-Fri: 9AM-6PM</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Adi Shankara Store. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};