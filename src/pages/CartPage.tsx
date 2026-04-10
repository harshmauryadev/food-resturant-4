import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '@/src/context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '@/src/components/PageHeader';

export default function CartPage() {
  const { cart, addToCart, removeFromCart, totalItems } = useCart();

  const subtotal = cart.reduce((sum, item) => {
    const price = parseInt(item.price.replace('₹', ''));
    return sum + price * item.quantity;
  }, 0);

  const deliveryFee = totalItems > 0 ? 40 : 0;
  const total = subtotal + deliveryFee;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <PageHeader 
        title="Your Cart" 
        subtitle="Review Your Order" 
        backgroundImage="https://images.unsplash.com/photo-1550966842-2849a220276c?auto=format&fit=crop&q=80&w=2000"
      />

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          {cart.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 bg-secondary mx-auto rounded-full flex items-center justify-center mb-8">
                <ShoppingBag className="w-12 h-12 text-primary opacity-20" />
              </div>
              <h2 className="text-3xl font-serif font-bold mb-4">Your cart is empty</h2>
              <p className="text-foreground/60 mb-10 max-w-md mx-auto">
                Looks like you haven't added anything to your cart yet. 
                Explore our menu and find something delicious!
              </p>
              <Link 
                to="/menu" 
                className="inline-flex items-center gap-2 bg-primary text-white px-10 py-4 rounded-full font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
              >
                Browse Menu <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-6">
                <AnimatePresence mode='popLayout'>
                  {cart.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="bg-white rounded-3xl p-6 flex flex-col md:flex-row items-center gap-6 shadow-sm border border-gray-100"
                    >
                      <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      
                      <div className="flex-grow text-center md:text-left">
                        <h3 className="text-xl font-serif font-bold mb-1">{item.name}</h3>
                        <p className="text-primary font-bold">{item.price}</p>
                      </div>

                      <div className="flex items-center gap-4 bg-secondary/50 p-2 rounded-2xl">
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="w-8 h-8 rounded-xl bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-bold w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => addToCart(item)}
                          className="w-8 h-8 rounded-xl bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-bold text-lg mb-2">₹{parseInt(item.price.replace('₹', '')) * item.quantity}</p>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-600 transition-colors p-2"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-gray-100 sticky top-32">
                  <h3 className="text-2xl font-serif font-bold mb-8">Order Summary</h3>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-foreground/60">
                      <span>Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-foreground/60">
                      <span>Delivery Fee</span>
                      <span>₹{deliveryFee}</span>
                    </div>
                    <div className="pt-4 border-t border-gray-100 flex justify-between text-xl font-bold">
                      <span>Total</span>
                      <span className="text-primary">₹{total}</span>
                    </div>
                  </div>

                  <button className="w-full bg-foreground text-white py-5 rounded-2xl font-bold hover:bg-foreground/90 transition-all shadow-xl shadow-black/10 mb-4">
                    Proceed to Checkout
                  </button>
                  
                  <p className="text-center text-xs text-foreground/40">
                    By proceeding, you agree to our Terms of Service and Privacy Policy.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
}
