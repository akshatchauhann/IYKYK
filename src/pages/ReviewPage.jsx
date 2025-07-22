// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { 
//   Lock, 
//   MapPin, 
//   CreditCard, 
//   Package,
//   CheckCircle,
//   Edit,
//   ArrowLeft,
//   ShoppingBag,
//   Truck,
//   Shield,
//   Award,
//   Clock,
//   User,
//   Phone,
//   Mail,
//   Calendar
// } from "lucide-react";

// const OrderReview = () => {
//   const [orderData, setOrderData] = useState({
//     address: {
//       _id: "addr1",
//       nickname: "Home",
//       street: "123 Art Gallery Lane",
//       city: "New York",
//       state: "NY",
//       zipCode: "10001",
//       phone: "(555) 123-4567"
//     },
//     paymentMethod: "razorpay",
//     items: [
//       {
//         id: 1,
//         title: "Renaissance Garden",
//         artist: "Maria Castellano",
//         price: 2850,
//         quantity: 1,
//         image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
//         medium: "Oil on Canvas",
//         dimensions: "24\" x 36\"",
//         year: "2023"
//       },
//       {
//         id: 2,
//         title: "Venetian Cartography",
//         artist: "Historical Collection",
//         price: 4200,
//         quantity: 1,
//         image: "https://images.unsplash.com/photo-1594736797933-d0a56ba95d88?w=400&h=400&fit=crop",
//         medium: "Antique Print",
//         dimensions: "18\" x 24\"",
//         year: "1680"
//       }
//     ]
//   });
  
//   const [loading, setLoading] = useState(false);
//   const [placingOrder, setPlacingOrder] = useState(false);
//   const [orderConfirmed, setOrderConfirmed] = useState(false);
//   const [orderDetails, setOrderDetails] = useState(null);
//   const [notifications, setNotifications] = useState([]);

//   const subtotal = orderData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
//   const tax = subtotal * 0.0875;
//   const shipping = subtotal > 1000 ? 0 : 50;
//   const total = subtotal + tax + shipping;

//   const showNotification = (message, type = 'success') => {
//     const id = Date.now();
//     setNotifications(prev => [...prev, { id, message, type }]);
//     setTimeout(() => {
//       setNotifications(prev => prev.filter(n => n.id !== id));
//     }, 4000);
//   };

//   useEffect(() => {
//     // Data is already set in initial state
//   }, []);

//   const handlePlaceOrder = async () => {
//     setPlacingOrder(true);
    
//     const orderPayload = {
//       addressId: orderData.address._id,
//       items: orderData.items,
//       total,
//       paymentMethod: orderData.paymentMethod,
//     };

//     try {
//       if (orderData.paymentMethod === "cod") {
//         await new Promise(resolve => setTimeout(resolve, 2000));
        
//         const confirmedOrder = {
//           orderId: `ART-${Date.now()}`,
//           estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
//           status: "confirmed",
//           ...orderPayload
//         };
        
//         setOrderDetails(confirmedOrder);
//         setOrderConfirmed(true);
//         showNotification("✅ Order placed successfully via Cash on Delivery!", 'success');
//       } else {
//         await new Promise(resolve => setTimeout(resolve, 1000));
        
//         setTimeout(() => {
//           const confirmedOrder = {
//             orderId: `ART-${Date.now()}`,
//             paymentId: "pay_demo123456",
//             estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
//             status: "confirmed",
//             ...orderPayload
//           };
          
//           setOrderDetails(confirmedOrder);
//           setOrderConfirmed(true);
//           showNotification("🎉 Payment successful! Order confirmed.", 'success');
//         }, 2000);
//       }
//     } catch (error) {
//       showNotification("Failed to place order. Please try again.", 'error');
//     } finally {
//       setPlacingOrder(false);
//     }
//   };

//   const ProgressSteps = ({ isConfirmed = false }) => (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6 }}
//       className="mb-8 sm:mb-12 lg:mb-16"
//     >
//       <div className="flex items-center justify-center space-x-4 sm:space-x-6 md:space-x-8 lg:space-x-16">
//         <div className="flex items-center">
//           <div className="flex flex-col items-center">
//             <div className={`w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center mb-2 sm:mb-3 transition-all duration-300 ${
//               isConfirmed ? 'bg-green-600 text-white' : 'bg-stone-900 text-white'
//             }`}>
//               <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
//             </div>
//             <span className="text-xs sm:text-sm font-light text-stone-800">Shipping</span>
//           </div>
//           <div className={`w-8 sm:w-12 lg:w-16 h-px mx-2 sm:mx-3 lg:mx-4 transition-all duration-300 ${
//             isConfirmed ? 'bg-green-600' : 'bg-stone-900'
//           }`} />
//         </div>
        
//         <div className="flex items-center">
//           <div className="flex flex-col items-center">
//             <div className={`w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center mb-2 sm:mb-3 transition-all duration-300 ${
//               isConfirmed ? 'bg-green-600 text-white' : 'bg-stone-900 text-white'
//             }`}>
//               <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
//             </div>
//             <span className="text-xs sm:text-sm font-light text-stone-800">Payment</span>
//           </div>
//           <div className={`w-8 sm:w-12 lg:w-16 h-px mx-2 sm:mx-3 lg:mx-4 transition-all duration-300 ${
//             isConfirmed ? 'bg-green-600' : 'bg-stone-900'
//           }`} />
//         </div>
        
//         <div className="flex items-center">
//           <div className="flex flex-col items-center">
//             <div className={`w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center mb-2 sm:mb-3 transition-all duration-300 ${
//               isConfirmed ? 'bg-green-600 text-white' : 'bg-amber-600 text-white'
//             }`}>
//               {isConfirmed ? <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" /> : <Package className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />}
//             </div>
//             <span className="text-xs sm:text-sm font-light text-stone-800">
//               {isConfirmed ? 'Confirmed' : 'Review'}
//             </span>
//           </div>
//         </div>
//       </div>
//     </motion.div>
//   );

//   if (loading) {
//     return (
//       <main className="min-h-screen bg-stone-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-stone-900 mb-4"></div>
//           <p className="text-stone-600 font-light">Loading your order...</p>
//         </div>
//       </main>
//     );
//   }

//   if (orderConfirmed && orderDetails) {
//     return (
//       <main className="min-h-screen bg-stone-50">
//         <div className="fixed top-4 right-4 z-50 space-y-2">
//           <AnimatePresence>
//             {notifications.map((notification) => (
//               <motion.div
//                 key={notification.id}
//                 initial={{ opacity: 0, x: 100 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: 100 }}
//                 className={`px-6 py-3 rounded-lg shadow-lg text-white ${
//                   notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
//                 }`}
//               >
//                 {notification.message}
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </div>

//         <section className="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-green-100 via-emerald-50/10 to-green-200">
//           <div className="container mx-auto px-4 max-w-6xl">
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 1 }}
//               className="text-center"
//             >
//               <motion.div
//                 initial={{ scale: 0 }}
//                 animate={{ scale: 1 }}
//                 transition={{ duration: 0.8, delay: 0.3 }}
//                 className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-8"
//               >
//                 <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-white" />
//               </motion.div>
//               <motion.div
//                 initial={{ width: 0 }}
//                 animate={{ width: "80px" }}
//                 transition={{ duration: 0.8, delay: 0.5 }}
//                 className="h-px bg-green-600 mx-auto mb-6 sm:mb-8"
//               />
//               <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-4 sm:mb-6 text-stone-800 tracking-wide">
//                 Order Confirmed
//               </h1>
//               <p className="text-base sm:text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed px-4">
//                 Thank you for your purchase! Your order has been successfully placed.
//               </p>
//               <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-white border border-green-200 rounded-lg inline-block">
//                 <p className="text-xs sm:text-sm text-stone-600 font-light mb-2">Order Number</p>
//                 <p className="font-serif text-lg sm:text-xl lg:text-2xl text-stone-800 font-light">{orderDetails.orderId}</p>
//               </div>
//             </motion.div>
//           </div>
//         </section>

//         <div className="container mx-auto px-4 max-w-7xl py-12 sm:py-16 lg:py-20">
//           <ProgressSteps isConfirmed={true} />

//           <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
//             <div className="lg:col-span-2 space-y-6 lg:space-y-8">
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6 }}
//                 className="bg-white border border-stone-200 rounded-lg shadow-sm p-4 sm:p-6 lg:p-8"
//               >
//                 <div className="flex items-center space-x-3 mb-4 sm:mb-6">
//                   <Package className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
//                   <h2 className="font-serif text-xl sm:text-2xl text-stone-800 font-light">Order Status</h2>
//                 </div>
                
//                 <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
//                   <div className="text-center">
//                     <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
//                       <CheckCircle className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-green-600" />
//                     </div>
//                     <h3 className="font-serif text-base sm:text-lg text-stone-800 font-light mb-1 sm:mb-2">Order Placed</h3>
//                     <p className="text-xs sm:text-sm text-stone-600 font-light">Just now</p>
//                   </div>
                  
//                   <div className="text-center">
//                     <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
//                       <Package className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-stone-400" />
//                     </div>
//                     <h3 className="font-serif text-base sm:text-lg text-stone-600 font-light mb-1 sm:mb-2">Processing</h3>
//                     <p className="text-xs sm:text-sm text-stone-500 font-light">1-2 business days</p>
//                   </div>
                  
//                   <div className="text-center">
//                     <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
//                       <Truck className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-stone-400" />
//                     </div>
//                     <h3 className="font-serif text-base sm:text-lg text-stone-600 font-light mb-1 sm:mb-2">Delivered</h3>
//                     <p className="text-xs sm:text-sm text-stone-500 font-light">Est. {orderDetails.estimatedDelivery}</p>
//                   </div>
//                 </div>
//               </motion.div>

//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.1 }}
//                 className="bg-white border border-stone-200 rounded-lg shadow-sm p-4 sm:p-6 lg:p-8"
//               >
//                 <h2 className="font-serif text-xl sm:text-2xl text-stone-800 font-light mb-4 sm:mb-6">Your Artworks</h2>
                
//                 <div className="space-y-4 sm:space-y-6">
//                   {orderDetails.items.map((item, index) => (
//                     <motion.div
//                       key={item.id}
//                       initial={{ opacity: 0, y: 20 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       transition={{ duration: 0.4, delay: index * 0.1 }}
//                       className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 lg:space-x-6 pb-4 sm:pb-6 border-b border-stone-200 last:border-b-0"
//                     >
//                       <div className="w-full sm:w-20 lg:w-24 h-20 lg:h-24 bg-stone-100 rounded-lg overflow-hidden flex-shrink-0">
//                         <img
//                           src={item.image}
//                           alt={item.title}
//                           className="w-full h-full object-cover"
//                         />
//                       </div>
//                       <div className="flex-1 min-w-0">
//                         <h3 className="font-serif text-lg sm:text-xl text-stone-800 font-light mb-1 sm:mb-2">
//                           {item.title}
//                         </h3>
//                         <p className="text-stone-600 font-light mb-1">{item.artist}</p>
//                         <p className="text-sm text-stone-500 font-light">
//                           {item.medium} • {item.dimensions} • {item.year}
//                         </p>
//                       </div>
//                       <div className="text-left sm:text-right flex-shrink-0 w-full sm:w-auto">
//                         <p className="font-serif text-lg sm:text-xl text-stone-800">${item.price.toFixed(2)}</p>
//                         <p className="text-sm text-stone-500 font-light">Qty: {item.quantity}</p>
//                       </div>
//                     </motion.div>
//                   ))}
//                 </div>
//               </motion.div>

//               <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.6, delay: 0.2 }}
//                   className="bg-white border border-stone-200 rounded-lg shadow-sm p-4 sm:p-6"
//                 >
//                   <div className="flex items-center space-x-3 mb-3 sm:mb-4">
//                     <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-stone-600" />
//                     <h3 className="font-serif text-base sm:text-lg text-stone-800 font-light">Shipping Address</h3>
//                   </div>
//                   <div className="text-stone-600 font-light space-y-1 text-sm sm:text-base">
//                     <p className="font-medium">{orderDetails.address.nickname}</p>
//                     <p>{orderDetails.address.street}</p>
//                     <p>{orderDetails.address.city}, {orderDetails.address.state} {orderDetails.address.zipCode}</p>
//                     <p>{orderDetails.address.phone}</p>
//                   </div>
//                 </motion.div>

//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.6, delay: 0.3 }}
//                   className="bg-white border border-stone-200 rounded-lg shadow-sm p-4 sm:p-6"
//                 >
//                   <div className="flex items-center space-x-3 mb-3 sm:mb-4">
//                     <CreditCard className="w-4 h-4 sm:w-5 sm:h-5 text-stone-600" />
//                     <h3 className="font-serif text-base sm:text-lg text-stone-800 font-light">Payment Method</h3>
//                   </div>
//                   <div className="text-stone-600 font-light space-y-1 text-sm sm:text-base">
//                     <p>{orderDetails.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Credit/Debit Card'}</p>
//                     {orderDetails.paymentId && (
//                       <p className="text-xs sm:text-sm text-stone-500">Payment ID: {orderDetails.paymentId}</p>
//                     )}
//                   </div>
//                 </motion.div>
//               </div>
//             </div>

//             <div className="lg:col-span-1 space-y-6 lg:space-y-8">
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.2 }}
//                 className="bg-white border border-stone-200 rounded-lg shadow-sm p-4 sm:p-6"
//               >
//                 <h3 className="font-serif text-lg sm:text-xl text-stone-800 mb-3 sm:mb-4 font-light">Order Summary</h3>
                
//                 <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
//                   <div className="flex justify-between text-stone-600 font-light text-sm sm:text-base">
//                     <span>Subtotal</span>
//                     <span>${subtotal.toFixed(2)}</span>
//                   </div>
//                   <div className="flex justify-between text-stone-600 font-light text-sm sm:text-base">
//                     <span>Shipping</span>
//                     <span>{shipping === 0 ? "FREE" : `$${shipping}`}</span>
//                   </div>
//                   <div className="flex justify-between text-stone-600 font-light text-sm sm:text-base">
//                     <span>Tax</span>
//                     <span>${tax.toFixed(2)}</span>
//                   </div>
//                   <div className="border-t border-stone-200 pt-2 sm:pt-3">
//                     <div className="flex justify-between font-serif text-base sm:text-lg text-stone-800">
//                       <span>Total</span>
//                       <span>${total.toFixed(2)}</span>
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>

//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.3 }}
//                 className="bg-white border border-stone-200 rounded-lg shadow-sm p-4 sm:p-6"
//               >
//                 <h3 className="font-serif text-base sm:text-lg text-stone-800 mb-3 sm:mb-4 font-light">What's Next?</h3>
                
//                 <div className="space-y-3 sm:space-y-4">
//                   <div className="flex items-start space-x-3">
//                     <div className="w-5 h-5 sm:w-6 sm:h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
//                       <Mail className="w-2 h-2 sm:w-3 sm:h-3 text-green-600" />
//                     </div>
//                     <div>
//                       <p className="font-light text-stone-800 mb-1 text-sm sm:text-base">Order Confirmation</p>
//                       <p className="text-xs sm:text-sm text-stone-600 font-light">
//                         We've sent a confirmation email with your order details.
//                       </p>
//                     </div>
//                   </div>
                  
//                   <div className="flex items-start space-x-3">
//                     <div className="w-5 h-5 sm:w-6 sm:h-6 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
//                       <Package className="w-2 h-2 sm:w-3 sm:h-3 text-amber-600" />
//                     </div>
//                     <div>
//                       <p className="font-light text-stone-800 mb-1 text-sm sm:text-base">Processing</p>
//                       <p className="text-xs sm:text-sm text-stone-600 font-light">
//                         Your artwork will be carefully prepared for shipping.
//                       </p>
//                     </div>
//                   </div>
                  
//                   <div className="flex items-start space-x-3">
//                     <div className="w-5 h-5 sm:w-6 sm:h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
//                       <Truck className="w-2 h-2 sm:w-3 sm:h-3 text-blue-600" />
//                     </div>
//                     <div>
//                       <p className="font-light text-stone-800 mb-1 text-sm sm:text-base">Shipping Updates</p>
//                       <p className="text-xs sm:text-sm text-stone-600 font-light">
//                         Track your order with updates via email and SMS.
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>

//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.4 }}
//                 className="bg-stone-50 border border-stone-200 rounded-lg p-4 sm:p-6"
//               >
//                 <h3 className="font-serif text-base sm:text-lg text-stone-800 mb-3 sm:mb-4 font-light">Need Help?</h3>
//                 <div className="space-y-2 sm:space-y-3">
//                   <div className="flex items-center space-x-3">
//                     <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-stone-600" />
//                     <span className="text-xs sm:text-sm font-light text-stone-600">(555) 123-4567</span>
//                   </div>
//                   <div className="flex items-center space-x-3">
//                     <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-stone-600" />
//                     <span className="text-xs sm:text-sm font-light text-stone-600">support@artgallery.com</span>
//                   </div>
//                   <div className="flex items-center space-x-3">
//                     <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-stone-600" />
//                     <span className="text-xs sm:text-sm font-light text-stone-600">Mon-Fri 9AM-6PM EST</span>
//                   </div>
//                 </div>
//               </motion.div>
//             </div>
//           </div>

//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.5 }}
//             className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-stone-200"
//           >
//             <div className="text-center mb-8 sm:mb-12">
//               <h3 className="font-serif text-xl sm:text-2xl text-stone-800 mb-3 sm:mb-4 font-light">Your Purchase is Protected</h3>
//               <p className="text-stone-600 max-w-2xl mx-auto font-light leading-relaxed text-sm sm:text-base">
//                 Every artwork comes with our comprehensive protection and satisfaction guarantee
//               </p>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
//               {[
//                 {
//                   icon: Shield,
//                   title: "Authenticity Guarantee",
//                   description: "Every piece is verified and comes with a certificate of authenticity"
//                 },
//                 {
//                   icon: Award,
//                   title: "Quality Assurance",
//                   description: "Professional packaging and handling by art specialists"
//                 },
//                 {
//                   icon: Lock,
//                   title: "Secure Delivery",
//                   description: "Insured shipping with signature confirmation and tracking"
//                 }
//               ].map((feature, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
//                   className="text-center"
//                 >
//                   <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 bg-stone-100 rounded-full flex items-center justify-center">
//                     <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-stone-600" />
//                   </div>
//                   <h4 className="font-serif text-base sm:text-lg text-stone-800 mb-2 sm:mb-3 font-light">{feature.title}</h4>
//                   <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">{feature.description}</p>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.7 }}
//             className="mt-12 sm:mt-16 text-center space-y-4 sm:space-x-4 sm:space-y-0 sm:flex sm:justify-center"
//           >
//             <button className="inline-flex items-center space-x-2 px-6 sm:px-8 py-2 sm:py-3 bg-stone-900 text-white hover:bg-stone-800 transition-all duration-300 rounded-lg font-light tracking-wide text-sm sm:text-base">
//               <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
//               <span>Continue Shopping</span>
//             </button>
//             <button className="inline-flex items-center space-x-2 px-6 sm:px-8 py-2 sm:py-3 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors rounded-lg font-light text-sm sm:text-base">
//               <User className="w-4 h-4 sm:w-5 sm:h-5" />
//               <span>View Account</span>
//             </button>
//           </motion.div>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-stone-50">
//       <div className="fixed top-4 right-4 z-50 space-y-2">
//         <AnimatePresence>
//           {notifications.map((notification) => (
//             <motion.div
//               key={notification.id}
//               initial={{ opacity: 0, x: 100 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: 100 }}
//               className={`px-6 py-3 rounded-lg shadow-lg text-white ${
//                 notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
//               }`}
//             >
//               {notification.message}
//             </motion.div>
//           ))}
//         </AnimatePresence>
//       </div>

//       <section className="relative py-24 bg-gradient-to-br from-stone-100 via-amber-50/10 to-stone-200">
//         <div className="container mx-auto px-4 max-w-6xl">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1 }}
//             className="text-center"
//           >
//             <motion.div
//               initial={{ width: 0 }}
//               animate={{ width: "80px" }}
//               transition={{ duration: 0.8, delay: 0.3 }}
//               className="h-px bg-amber-600 mx-auto mb-8"
//             />
//             <h1 className="font-serif text-5xl md:text-6xl font-light mb-6 text-stone-800 tracking-wide">
//               Review Your Order
//             </h1>
//             <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
//               Please review your order details before confirming your purchase
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       <div className="container mx-auto px-4 max-w-7xl py-12 sm:py-16 lg:py-20">
//         <ProgressSteps isConfirmed={false} />

//         <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
//           <div className="lg:col-span-2 space-y-6 lg:space-y-8">
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               className="bg-white border border-stone-200 rounded-lg shadow-sm p-4 sm:p-6 lg:p-8"
//             >
//               <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 lg:mb-8">
//                 <div className="flex items-center space-x-3 mb-4 sm:mb-0">
//                   <Package className="w-5 h-5 sm:w-6 sm:h-6 text-stone-600" />
//                   <h2 className="font-serif text-xl sm:text-2xl text-stone-800 font-light">Your Artworks</h2>
//                 </div>
//                 <span className="text-stone-500 font-light text-sm sm:text-base">{orderData.items.length} {orderData.items.length === 1 ? 'item' : 'items'}</span>
//               </div>

//               <div className="space-y-4 sm:space-y-6">
//                 {orderData.items.map((item, index) => (
//                   <motion.div
//                     key={item.id}
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.4, delay: index * 0.1 }}
//                     className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 lg:space-x-6 pb-4 sm:pb-6 border-b border-stone-200 last:border-b-0"
//                   >
//                     <div className="w-full sm:w-20 lg:w-24 h-20 lg:h-24 bg-stone-100 rounded-lg overflow-hidden flex-shrink-0">
//                       <img
//                         src={item.image}
//                         alt={item.title}
//                         className="w-full h-full object-cover"
//                       />
//                     </div>
//                     <div className="flex-1 min-w-0">
//                       <h3 className="font-serif text-lg sm:text-xl text-stone-800 font-light mb-1 sm:mb-2">
//                         {item.title}
//                       </h3>
//                       <p className="text-stone-600 font-light mb-1">{item.artist}</p>
//                       <p className="text-sm text-stone-500 font-light">
//                         {item.medium} • {item.dimensions}
//                       </p>
//                     </div>
//                     <div className="text-left sm:text-right flex-shrink-0 w-full sm:w-auto">
//                       <p className="font-serif text-lg sm:text-xl text-stone-800">${item.price.toFixed(2)}</p>
//                       <p className="text-sm text-stone-500 font-light">Qty: {item.quantity}</p>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>

//             <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.1 }}
//                 className="bg-white border border-stone-200 rounded-lg shadow-sm p-4 sm:p-6"
//               >
//                 <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 sm:mb-4">
//                   <div className="flex items-center space-x-3 mb-2 sm:mb-0">
//                     <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-stone-600" />
//                     <h3 className="font-serif text-base sm:text-lg text-stone-800 font-light">Shipping Address</h3>
//                   </div>
//                   <button className="text-amber-600 hover:text-amber-700 font-light text-xs sm:text-sm flex items-center space-x-1">
//                     <Edit className="w-3 h-3" />
//                     <span>Change</span>
//                   </button>
//                 </div>
//                 <div className="text-stone-600 font-light space-y-1 text-sm sm:text-base">
//                   <p className="font-medium">{orderData.address.nickname}</p>
//                   <p>{orderData.address.street}</p>
//                   <p>{orderData.address.city}, {orderData.address.state} {orderData.address.zipCode}</p>
//                   <p>{orderData.address.phone}</p>
//                 </div>
//               </motion.div>

//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: 0.2 }}
//                 className="bg-white border border-stone-200 rounded-lg shadow-sm p-4 sm:p-6"
//               >
//                 <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 sm:mb-4">
//                   <div className="flex items-center space-x-3 mb-2 sm:mb-0">
//                     <CreditCard className="w-4 h-4 sm:w-5 sm:h-5 text-stone-600" />
//                     <h3 className="font-serif text-base sm:text-lg text-stone-800 font-light">Payment Method</h3>
//                   </div>
//                   <button className="text-amber-600 hover:text-amber-700 font-light text-xs sm:text-sm flex items-center space-x-1">
//                     <Edit className="w-3 h-3" />
//                     <span>Change</span>
//                   </button>
//                 </div>
//                 <div className="text-stone-600 font-light space-y-1 text-sm sm:text-base">
//                   <p>{orderData.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Credit/Debit Card'}</p>
//                   <p className="text-xs sm:text-sm text-stone-500">
//                     {orderData.paymentMethod === 'cod' 
//                       ? 'Pay when your artwork arrives' 
//                       : 'Secure payment via Razorpay'
//                     }
//                   </p>
//                 </div>
//               </motion.div>
//             </div>

//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.3 }}
//               className="bg-white border border-stone-200 rounded-lg shadow-sm p-4 sm:p-6 lg:p-8"
//             >
//               <div className="flex items-center space-x-3 mb-4 sm:mb-6">
//                 <Truck className="w-5 h-5 sm:w-6 sm:h-6 text-stone-600" />
//                 <h2 className="font-serif text-xl sm:text-2xl text-stone-800 font-light">Delivery Information</h2>
//               </div>
              
//               <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
//                 <div>
//                   <h4 className="font-serif text-base sm:text-lg text-stone-800 font-light mb-3">Estimated Delivery</h4>
//                   <div className="flex items-center space-x-3 mb-4">
//                     <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-stone-600" />
//                     <span className="text-stone-600 font-light text-sm sm:text-base">
//                       {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { 
//                         weekday: 'long', 
//                         year: 'numeric', 
//                         month: 'long', 
//                         day: 'numeric' 
//                       })}
//                     </span>
//                   </div>
//                   <p className="text-xs sm:text-sm text-stone-500 font-light">
//                     Professional art handling and insured shipping included
//                   </p>
//                 </div>
                
//                 <div>
//                   <h4 className="font-serif text-base sm:text-lg text-stone-800 font-light mb-3">Shipping Details</h4>
//                   <div className="space-y-2 text-xs sm:text-sm text-stone-600 font-light">
//                     <p>• White-glove delivery service</p>
//                     <p>• Signature required upon delivery</p>
//                     <p>• Full insurance coverage included</p>
//                     <p>• Real-time tracking updates</p>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </div>

//           <div className="lg:col-span-1 space-y-6 lg:space-y-8">
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.2 }}
//               className="bg-white border border-stone-200 rounded-lg shadow-sm p-4 sm:p-6 lg:p-8"
//             >
//               <h2 className="font-serif text-xl sm:text-2xl text-stone-800 mb-4 sm:mb-6 font-light">Order Summary</h2>
              
//               <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
//                 <div className="flex justify-between text-stone-600 font-light text-sm sm:text-base">
//                   <span>Subtotal ({orderData.items.length} {orderData.items.length === 1 ? 'item' : 'items'})</span>
//                   <span>${subtotal.toFixed(2)}</span>
//                 </div>
                
//                 <div className="flex justify-between text-stone-600 font-light text-sm sm:text-base">
//                   <span>Shipping</span>
//                   <span>{shipping === 0 ? "FREE" : `${shipping}`}</span>
//                 </div>
                
//                 <div className="flex justify-between text-stone-600 font-light text-sm sm:text-base">
//                   <span>Tax</span>
//                   <span>${tax.toFixed(2)}</span>
//                 </div>
                
//                 <div className="border-t border-stone-200 pt-3 sm:pt-4">
//                   <div className="flex justify-between font-serif text-lg sm:text-xl text-stone-800">
//                     <span>Total</span>
//                     <span>${total.toFixed(2)}</span>
//                   </div>
//                 </div>
//               </div>

//               <button
//                 onClick={handlePlaceOrder}
//                 disabled={placingOrder}
//                 className="w-full bg-green-600 text-white py-3 sm:py-4 rounded-lg hover:bg-green-700 transition-all duration-300 flex items-center justify-center space-x-3 font-light tracking-wide disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
//               >
//                 {placingOrder ? (
//                   <>
//                     <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
//                     <span>Processing Order...</span>
//                   </>
//                 ) : (
//                   <>
//                     <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
//                     <span>Confirm & Place Order</span>
//                   </>
//                 )}
//               </button>
              
//               <p className="text-xs text-stone-500 text-center mt-3 sm:mt-4 font-light">
//                 By placing this order, you agree to our Terms of Service and Privacy Policy
//               </p>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.3 }}
//               className="bg-stone-50 border border-stone-200 rounded-lg p-4 sm:p-6"
//             >
//               <div className="flex items-center space-x-3 mb-3 sm:mb-4">
//                 <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
//                 <h3 className="font-serif text-base sm:text-lg text-stone-800 font-light">Your Purchase is Protected</h3>
//               </div>
//               <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-stone-600 font-light">
//                 <div className="flex items-center space-x-2">
//                   <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
//                   <span>256-bit SSL encryption</span>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
//                   <span>Authenticity guarantee</span>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
//                   <span>30-day return policy</span>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
//                   <span>Insured shipping</span>
//                 </div>
//               </div>
//             </motion.div>

//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.4 }}
//               className="bg-white border border-stone-200 rounded-lg shadow-sm p-4 sm:p-6"
//             >
//               <h3 className="font-serif text-base sm:text-lg text-stone-800 mb-3 sm:mb-4 font-light">Need Assistance?</h3>
//               <div className="space-y-2 sm:space-y-3">
//                 <div className="flex items-center space-x-3">
//                   <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-stone-600" />
//                   <span className="text-xs sm:text-sm font-light text-stone-600">(555) 123-4567</span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-stone-600" />
//                   <span className="text-xs sm:text-sm font-light text-stone-600">support@artgallery.com</span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-stone-600" />
//                   <span className="text-xs sm:text-sm font-light text-stone-600">Available 24/7</span>
//                 </div>
//               </div>
//             </motion.div>
//           </div>
//         </div>

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.5 }}
//           className="mt-12 sm:mt-16"
//         >
//           <button className="flex items-center space-x-2 px-4 sm:px-6 py-2 sm:py-3 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors rounded-lg font-light text-sm sm:text-base">
//             <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
//             <span>Back to Checkout</span>
//           </button>
//         </motion.div>
//       </div>
//     </main>
//   );
// };

// export default OrderReview;