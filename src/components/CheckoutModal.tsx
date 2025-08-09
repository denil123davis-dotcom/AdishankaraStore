import React, { useState } from 'react';
import { X, CreditCard, User, MapPin, Phone, Mail, CheckCircle } from 'lucide-react';
import { CartItem } from '../types/Product';
import { User as UserType } from '../types/User';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  user: UserType | null;
  onOrderComplete: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  user,
  onOrderComplete,
}) => {
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [orderDetails, setOrderDetails] = useState({
    deliveryAddress: '',
    phoneNumber: '',
    paymentMethod: 'cash',
    notes: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = total > 500 ? 0 : 20;
  const finalTotal = total + deliveryFee;

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setStep('success');
  };

  const handleOrderComplete = () => {
    onOrderComplete();
    onClose();
    setStep('details');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="text-xl font-medium text-gray-900">
              {step === 'details' && 'Order Details'}
              {step === 'payment' && 'Payment'}
              {step === 'success' && 'Order Confirmed'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-full transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {step === 'details' && (
            <form onSubmit={handleDetailsSubmit} className="p-6">
              {/* Order Summary */}
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-4">Order Summary</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-center">
                      <div className="flex items-center space-x-3">
                        <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded" />
                        <div>
                          <p className="font-medium text-sm">{item.name}</p>
                          <p className="text-gray-500 text-xs">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="font-medium">₹{item.price * item.quantity}</p>
                    </div>
                  ))}
                  <div className="border-t pt-3 space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>₹{total}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery Fee:</span>
                      <span>{deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}</span>
                    </div>
                    <div className="flex justify-between font-medium text-lg border-t pt-2">
                      <span>Total:</span>
                      <span>₹{finalTotal}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Delivery Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Student Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        value={user?.name || ''}
                        disabled
                        className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Adi Shankara ID
                    </label>
                    <input
                      type="text"
                      value={user?.collegeId || ''}
                      disabled
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Delivery Address *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <textarea
                      value={orderDetails.deliveryAddress}
                      onChange={(e) => setOrderDetails({...orderDetails, deliveryAddress: e.target.value})}
                      className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
                      rows={3}
                      placeholder="Enter your delivery address (Room number, Hostel/Department)"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      type="tel"
                      value={orderDetails.phoneNumber}
                      onChange={(e) => setOrderDetails({...orderDetails, phoneNumber: e.target.value})}
                      className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Special Instructions (Optional)
                  </label>
                  <textarea
                    value={orderDetails.notes}
                    onChange={(e) => setOrderDetails({...orderDetails, notes: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400"
                    rows={2}
                    placeholder="Any special delivery instructions..."
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-6 bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
              >
                Continue to Payment
              </button>
            </form>
          )}

          {step === 'payment' && (
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-4">Payment Method</h3>
                <div className="space-y-3">
                  <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="payment"
                      value="cash"
                      checked={orderDetails.paymentMethod === 'cash'}
                      onChange={(e) => setOrderDetails({...orderDetails, paymentMethod: e.target.value})}
                      className="text-gray-900"
                    />
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        💵
                      </div>
                      <div>
                        <p className="font-medium">Cash on Delivery</p>
                        <p className="text-sm text-gray-500">Pay when you receive your order</p>
                      </div>
                    </div>
                  </label>

                  <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="payment"
                      value="upi"
                      checked={orderDetails.paymentMethod === 'upi'}
                      onChange={(e) => setOrderDetails({...orderDetails, paymentMethod: e.target.value})}
                      className="text-gray-900"
                    />
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        📱
                      </div>
                      <div>
                        <p className="font-medium">UPI Payment</p>
                        <p className="text-sm text-gray-500">Pay using UPI apps like GPay, PhonePe</p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h4 className="font-medium mb-2">Order Total: ₹{finalTotal}</h4>
                <p className="text-sm text-gray-600">
                  {orderDetails.paymentMethod === 'cash' 
                    ? 'You will pay this amount when your order is delivered.'
                    : 'You will be redirected to complete the payment.'
                  }
                </p>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setStep('details')}
                  className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="flex-1 bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 disabled:bg-gray-400 transition-colors"
                >
                  {isProcessing ? 'Processing...' : 'Place Order'}
                </button>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              
              <h3 className="text-xl font-medium text-gray-900 mb-2">Order Confirmed!</h3>
              <p className="text-gray-600 mb-6">
                Your order has been successfully placed. You will receive a confirmation message shortly.
              </p>

              <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                <h4 className="font-medium mb-2">Order Details:</h4>
                <p className="text-sm text-gray-600">Order ID: #AS{Date.now().toString().slice(-6)}</p>
                <p className="text-sm text-gray-600">Total Amount: ₹{finalTotal}</p>
                <p className="text-sm text-gray-600">Payment Method: {orderDetails.paymentMethod === 'cash' ? 'Cash on Delivery' : 'UPI Payment'}</p>
                <p className="text-sm text-gray-600">Estimated Delivery: Within 2-3 hours</p>
              </div>

              <button
                onClick={handleOrderComplete}
                className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};