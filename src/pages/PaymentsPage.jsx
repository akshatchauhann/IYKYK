// /* eslint-disable no-unused-vars */
// import React, { useState } from "react";
// import {
//   CreditCard,
//   Lock,
//   User,
//   MapPin,
//   Phone,
//   Mail,
//   Check,
//   Plus,
//   Trash2,
//   Edit,
//   Shield,
//   Star,
//   Download,
//   Eye,
//   Clock,
//   DollarSign,
// } from "lucide-react";

// const Payments = () => {
//   const [activeTab, setActiveTab] = useState("cards");
//   const [showNotification, setShowNotification] = useState(false);
//   const [notificationMessage, setNotificationMessage] = useState("");
//   const [showAddCard, setShowAddCard] = useState(false);
//   const [selectedCard, setSelectedCard] = useState(null);
//   const [editingCard, setEditingCard] = useState(null);
//   const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
//   const [formErrors, setFormErrors] = useState({});
//   const [visibleTransactions, setVisibleTransactions] = useState(3);

//   const [paymentMethods, setPaymentMethods] = useState([
//     {
//       id: 1,
//       type: "card",
//       brand: "visa",
//       last4: "4242",
//       expiryMonth: "12",
//       expiryYear: "2026",
//       holderName: "Alexander Chen",
//       isDefault: true,
//       nickname: "Personal Card",
//     },
//     {
//       id: 2,
//       type: "card",
//       brand: "mastercard",
//       last4: "8888",
//       expiryMonth: "09",
//       expiryYear: "2025",
//       holderName: "Alexander Chen",
//       isDefault: false,
//       nickname: "Business Card",
//     },
//   ]);

//   const [transactions, setTransactions] = useState([
//     {
//       id: "TX001",
//       date: "2024-06-12",
//       amount: 2850,
//       status: "completed",
//       artwork: "Renaissance Garden",
//       artist: "Maria Castellano",
//       paymentMethod: "**** 4242",
//       type: "purchase",
//     },
//     {
//       id: "TX002",
//       date: "2024-06-08",
//       amount: 1850,
//       status: "completed",
//       artwork: "Art Nouveau Exposition",
//       artist: "Jules Chéret",
//       paymentMethod: "**** 8888",
//       type: "purchase",
//     },
//     {
//       id: "TX003",
//       date: "2024-06-05",
//       amount: 4200,
//       status: "pending",
//       artwork: "Venetian Cartography, 1642",
//       artist: "Historical Collection",
//       paymentMethod: "**** 4242",
//       type: "purchase",
//     },
//   ]);

//   const [billingInfo, setBillingInfo] = useState({
//     firstName: "Alexander",
//     lastName: "Chen",
//     email: "alexander.chen@email.com",
//     phone: "+1 (555) 123-4567",
//     address: "123 Gallery Street",
//     city: "New York",
//     state: "NY",
//     zipCode: "10001",
//     country: "United States",
//   });

//   const [newCard, setNewCard] = useState({
//     number: "",
//     expiryMonth: "",
//     expiryYear: "",
//     cvc: "",
//     holderName: "",
//     nickname: "",
//   });

//   const tabs = [
//     { id: "cards", name: "Payment Methods", icon: CreditCard },
//     { id: "history", name: "Transaction History", icon: Clock },
//     { id: "billing", name: "Billing Information", icon: User },
//   ];

//   const updateBillingInfo = (key, value) => {
//     setBillingInfo((prev) => ({ ...prev, [key]: value }));
//   };

//   const updateNewCard = (key, value) => {
//     // Format card number with spaces
//     if (key === "number") {
//       value = value
//         .replace(/\s/g, "")
//         .replace(/(.{4})/g, "$1 ")
//         .trim();
//       if (value.length > 19) return;
//     }

//     // Validate expiry month
//     if (key === "expiryMonth") {
//       value = value.replace(/\D/g, "");
//       if (value.length > 2 || parseInt(value) > 12) return;
//     }

//     // Validate expiry year
//     if (key === "expiryYear") {
//       value = value.replace(/\D/g, "");
//       if (value.length > 4) return;
//     }

//     // Validate CVC
//     if (key === "cvc") {
//       value = value.replace(/\D/g, "");
//       if (value.length > 4) return;
//     }

//     setNewCard((prev) => ({ ...prev, [key]: value }));

//     // Clear error for this field
//     if (formErrors[key]) {
//       setFormErrors((prev) => ({ ...prev, [key]: null }));
//     }
//   };

//   const showNotificationWithMessage = (message) => {
//     setNotificationMessage(message);
//     setShowNotification(true);
//     setTimeout(() => setShowNotification(false), 3000);
//   };

//   const validateCard = () => {
//     const errors = {};
//     const cardNumber = newCard.number.replace(/\s/g, "");

//     if (!cardNumber) errors.number = "Card number is required";
//     else if (cardNumber.length < 13) errors.number = "Invalid card number";

//     if (!newCard.expiryMonth) errors.expiryMonth = "Month required";
//     else if (
//       parseInt(newCard.expiryMonth) < 1 ||
//       parseInt(newCard.expiryMonth) > 12
//     ) {
//       errors.expiryMonth = "Invalid month";
//     }

//     if (!newCard.expiryYear) errors.expiryYear = "Year required";
//     else {
//       const currentYear = new Date().getFullYear();
//       const expYear = parseInt(newCard.expiryYear);
//       if (expYear < currentYear || expYear > currentYear + 20) {
//         errors.expiryYear = "Invalid year";
//       }
//     }

//     if (!newCard.cvc) errors.cvc = "CVC required";
//     else if (newCard.cvc.length < 3) errors.cvc = "Invalid CVC";

//     if (!newCard.holderName.trim())
//       errors.holderName = "Cardholder name required";

//     setFormErrors(errors);
//     return Object.keys(errors).length === 0;
//   };

//   const getBrandFromNumber = (number) => {
//     const cleanNumber = number.replace(/\s/g, "");
//     if (cleanNumber.startsWith("4")) return "visa";
//     if (cleanNumber.startsWith("5") || cleanNumber.startsWith("2"))
//       return "mastercard";
//     if (cleanNumber.startsWith("3")) return "amex";
//     return "visa";
//   };

//   const handleSave = () => {
//     showNotificationWithMessage("Changes saved successfully!");
//   };

//   const handleAddCard = () => {
//     if (!validateCard()) {
//       showNotificationWithMessage("Please fix the errors and try again");
//       return;
//     }

//     const cardNumber = newCard.number.replace(/\s/g, "");
//     const card = {
//       id: Date.now(),
//       type: "card",
//       brand: getBrandFromNumber(cardNumber),
//       last4: cardNumber.slice(-4),
//       expiryMonth: newCard.expiryMonth.padStart(2, "0"),
//       expiryYear: newCard.expiryYear,
//       holderName: newCard.holderName,
//       nickname:
//         newCard.nickname ||
//         `${getBrandFromNumber(cardNumber)} •••• ${cardNumber.slice(-4)}`,
//       isDefault: paymentMethods.length === 0,
//     };

//     setPaymentMethods((prev) => [...prev, card]);
//     setNewCard({
//       number: "",
//       expiryMonth: "",
//       expiryYear: "",
//       cvc: "",
//       holderName: "",
//       nickname: "",
//     });
//     setFormErrors({});
//     setShowAddCard(false);
//     showNotificationWithMessage("Payment method added successfully!");
//   };

//   const handleDeleteCard = (id) => {
//     const cardToDelete = paymentMethods.find((card) => card.id === id);
//     if (cardToDelete?.isDefault && paymentMethods.length > 1) {
//       // Set another card as default before deleting
//       const newDefault = paymentMethods.find((card) => card.id !== id);
//       setPaymentMethods((prev) =>
//         prev
//           .map((card) =>
//             card.id === newDefault.id ? { ...card, isDefault: true } : card
//           )
//           .filter((card) => card.id !== id)
//       );
//     } else {
//       setPaymentMethods((prev) => prev.filter((card) => card.id !== id));
//     }
//     setShowDeleteConfirm(null);
//     showNotificationWithMessage("Payment method removed successfully!");
//   };

//   const handleSetDefault = (id) => {
//     setPaymentMethods((prev) =>
//       prev.map((card) => ({ ...card, isDefault: card.id === id }))
//     );
//     showNotificationWithMessage("Default payment method updated!");
//   };

//   const handleEditCard = (card) => {
//     setEditingCard(card);
//     setNewCard({
//       number:` •••• •••• •••• ${card.last4}`,
//       expiryMonth: card.expiryMonth,
//       expiryYear: card.expiryYear,
//       cvc: "",
//       holderName: card.holderName,
//       nickname: card.nickname,
//     });
//     setShowAddCard(true);
//   };

//   const handleUpdateCard = () => {
//     if (!newCard.holderName.trim()) {
//       setFormErrors({ holderName: "Cardholder name required" });
//       return;
//     }

//     setPaymentMethods((prev) =>
//       prev.map((card) =>
//         card.id === editingCard.id
//           ? {
//               ...card,
//               holderName: newCard.holderName,
//               nickname: newCard.nickname || card.nickname,
//             }
//           : card
//       )
//     );

//     setEditingCard(null);
//     setNewCard({
//       number: "",
//       expiryMonth: "",
//       expiryYear: "",
//       cvc: "",
//       holderName: "",
//       nickname: "",
//     });
//     setShowAddCard(false);
//     setFormErrors({});
//     showNotificationWithMessage("Payment method updated successfully!");
//   };

//   const loadMoreTransactions = () => {
//     setVisibleTransactions((prev) => Math.min(prev + 3, transactions.length));
//   };

//   const exportTransactions = () => {
//     const csvContent = transactions
//       .map(
//         (t) =>
//           `${t.id},${t.date},${t.artwork},${t.artist},${t.amount},${t.status}`
//       )
//       .join("\n");

//     const blob = new Blob(
//       [`ID,Date,Artwork,Artist,Amount,Status\n${csvContent}`],
//       { type: "text/csv" }
//     );
//     const url = window.URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "transactions.csv";
//     a.click();
//     window.URL.revokeObjectURL(url);
//     showNotificationWithMessage("Transaction history exported!");
//   };

//   const Input = ({ icon: Icon, label, error, ...props }) => (
//     <div>
//       <label className="block text-sm font-medium text-stone-700 mb-2">
//         {label}
//       </label>
//       <div className="relative">
//         {Icon && (
//           <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stone-400" />
//         )}
//         <input
//           {...props}
//           className={`w-full p-3 ${
//             Icon ? "pl-11" : ""
//           } border rounded focus:outline-none focus:shadow-lg transition-all duration-200 ${
//             error
//               ? "border-red-500 focus:border-red-500"
//               : "border-stone-300 focus:border-amber-600 hover:border-stone-400"
//           }`}
//         />
//       </div>
//       {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
//     </div>
//   );

//   const CardBrand = ({ brand }) => {
//     const brandColors = {
//       visa: "bg-blue-600",
//       mastercard: "bg-red-600",
//       amex: "bg-green-600",
//     };

//     return (
//       <div
//         className={`w-8 h-5 rounded ${
//           brandColors[brand] || "bg-stone-400"
//         } flex items-center justify-center`}
//       >
//         <span className="text-white text-xs font-bold uppercase">
//           {brand.slice(0, 2)}
//         </span>
//       </div>
//     );
//   };

//   const StatusBadge = ({ status }) => {
//     const statusStyles = {
//       completed: "bg-green-100 text-green-800",
//       pending: "bg-amber-100 text-amber-800",
//       failed: "bg-red-100 text-red-800",
//     };

//     return (
//       <span
//         className={`px-2 py-1 text-xs font-medium rounded ${statusStyles[status]}`}
//       >
//         {status.charAt(0).toUpperCase() + status.slice(1)}
//       </span>
//     );
//   };

//   const PaymentMethodsTab = () => (
//     <>
//       <div className="space-y-6">
//         <div className="flex items-center justify-between">
//           <p className="text-stone-600">Manage your payment methods securely</p>
//           <button
//             onClick={() => setShowAddCard(true)}
//             className="flex items-center space-x-2 px-4 py-2 bg-stone-900 text-white hover:bg-amber-600 transition-colors duration-200 rounded"
//           >
//             <Plus className="w-4 h-4" />
//             <span>Add Card</span>
//           </button>
//         </div>

//         {/* Add Card Form */}
//         {showAddCard && (
//           <div className="border border-stone-200 rounded-lg p-6 bg-stone-50">
//             <h3 className="font-medium text-stone-800 mb-4">
//               {editingCard ? "Edit Payment Method" : "Add New Payment Method"}
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//               <div className="md:col-span-2">
//                 <Input
//                   icon={CreditCard}
//                   label="Card Number"
//                   type="text"
//                   value={newCard.number}
//                   onChange={(e) => updateNewCard("number", e.target.value)}
//                   placeholder="1234 5678 9012 3456"
//                   error={formErrors.number}
//                   disabled={editingCard}
//                 />
//               </div>
//               <Input
//                 label="Expiry Month"
//                 type="text"
//                 value={newCard.expiryMonth}
//                 onChange={(e) => updateNewCard("expiryMonth", e.target.value)}
//                 placeholder="MM"
//                 error={formErrors.expiryMonth}
//                 disabled={editingCard}
//               />
//               <Input
//                 label="Expiry Year"
//                 type="text"
//                 value={newCard.expiryYear}
//                 onChange={(e) => updateNewCard("expiryYear", e.target.value)}
//                 placeholder="YYYY"
//                 error={formErrors.expiryYear}
//                 disabled={editingCard}
//               />
//               {!editingCard && (
//                 <Input
//                   icon={Lock}
//                   label="CVC"
//                   type="text"
//                   value={newCard.cvc}
//                   onChange={(e) => updateNewCard("cvc", e.target.value)}
//                   placeholder="123"
//                   error={formErrors.cvc}
//                 />
//               )}
//               <Input
//                 icon={User}
//                 label="Cardholder Name"
//                 type="text"
//                 value={newCard.holderName}
//                 onChange={(e) => updateNewCard("holderName", e.target.value)}
//                 placeholder="Full name on card"
//                 error={formErrors.holderName}
//               />
//               <Input
//                 label="Nickname (Optional)"
//                 type="text"
//                 value={newCard.nickname}
//                 onChange={(e) => updateNewCard("nickname", e.target.value)}
//                 placeholder="Personal Card"
//               />
//             </div>
//             <div className="flex space-x-3">
//               <button
//                 onClick={editingCard ? handleUpdateCard : handleAddCard}
//                 className="px-4 py-2 bg-stone-900 text-white hover:bg-amber-600 transition-colors duration-200 rounded"
//               >
//                 {editingCard ? "Update Card" : "Add Card"}
//               </button>
//               <button
//                 onClick={() => {
//                   setShowAddCard(false);
//                   setEditingCard(null);
//                   setNewCard({
//                     number: "",
//                     expiryMonth: "",
//                     expiryYear: "",
//                     cvc: "",
//                     holderName: "",
//                     nickname: "",
//                   });
//                   setFormErrors({});
//                 }}
//                 className="px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors duration-200 rounded"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Payment Methods List */}
//         <div className="space-y-4">
//           {paymentMethods.map((method) => (
//             <div
//               key={method.id}
//               className="border border-stone-200 rounded-lg p-6 hover:border-stone-300 transition-colors duration-200"
//             >
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center space-x-4">
//                   <CardBrand brand={method.brand} />
//                   <div>
//                     <div className="flex items-center space-x-2">
//                       <span className="font-medium text-stone-800">
//                         •••• {method.last4}
//                       </span>
//                       {method.isDefault && (
//                         <span className="px-2 py-1 text-xs bg-amber-100 text-amber-800 rounded">
//                           Default
//                         </span>
//                       )}
//                     </div>
//                     <p className="text-sm text-stone-600">{method.nickname}</p>
//                     <p className="text-xs text-stone-500">
//                       Expires {method.expiryMonth}/{method.expiryYear}
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   {!method.isDefault && (
//                     <button
//                       onClick={() => handleSetDefault(method.id)}
//                       className="text-sm text-amber-600 hover:text-amber-700 transition-colors duration-200"
//                     >
//                       Set as Default
//                     </button>
//                   )}
//                   <button
//                     onClick={() => handleEditCard(method)}
//                     className="p-2 text-stone-400 hover:text-amber-600 transition-colors duration-200"
//                     title="Edit card"
//                   >
//                     <Edit className="w-4 h-4" />
//                   </button>
//                   <button
//                     onClick={() => setShowDeleteConfirm(method.id)}
//                     className="p-2 text-stone-400 hover:text-red-600 transition-colors duration-200"
//                     title="Delete card"
//                     disabled={paymentMethods.length === 1}
//                   >
//                     <Trash2 className="w-4 h-4" />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}

//           {paymentMethods.length === 0 && (
//             <div className="text-center py-12">
//               <CreditCard className="w-16 h-16 text-stone-300 mx-auto mb-4" />
//               <h3 className="text-lg font-medium text-stone-800 mb-2">
//                 No payment methods
//               </h3>
//               <p className="text-stone-600 mb-4">
//                 Add a payment method to start making purchases
//               </p>
//               <button
//                 onClick={() => setShowAddCard(true)}
//                 className="px-4 py-2 bg-stone-900 text-white hover:bg-amber-600 transition-colors duration-200 rounded"
//               >
//                 Add Your First Card
//               </button>
//             </div>
//           )}
//         </div>

//         {/* Delete Confirmation Modal */}
//         {showDeleteConfirm && (
//           <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//             <div className="bg-white max-w-md w-full p-6 rounded-lg">
//               <h3 className="text-lg font-medium text-stone-800 mb-4">
//                 Delete Payment Method
//               </h3>
//               <p className="text-stone-600 mb-6">
//                 Are you sure you want to delete this payment method? This action
//                 cannot be undone.
//               </p>
//               <div className="flex space-x-3">
//                 <button
//                   onClick={() => handleDeleteCard(showDeleteConfirm)}
//                   className="flex-1 px-4 py-2 bg-red-600 text-white hover:bg-red-700 transition-colors duration-200 rounded"
//                 >
//                   Delete
//                 </button>
//                 <button
//                   onClick={() => setShowDeleteConfirm(null)}
//                   className="flex-1 px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors duration-200 rounded"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//       <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
//         <div className="flex items-start space-x-3">
//           <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
//           <div>
//             <h4 className="font-medium text-blue-900 mb-1">
//               Secure Payment Processing
//             </h4>
//             <p className="text-sm text-blue-700">
//               Your payment information is encrypted and securely processed. We
//               never store your full card details.
//             </p>
//           </div>
//         </div>
//       </div>
//     </>
//   );

//   const TransactionHistoryTab = () => (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <p className="text-stone-600">
//           View your purchase history and transaction details
//         </p>
//         <button
//           onClick={exportTransactions}
//           className="flex items-center space-x-2 px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors duration-200 rounded"
//         >
//           <Download className="w-4 h-4" />
//           <span>Export</span>
//         </button>
//       </div>

//       <div className="space-y-4">
//         {transactions.slice(0, visibleTransactions).map((transaction) => (
//           <div
//             key={transaction.id}
//             className="border border-stone-200 rounded-lg p-6 hover:border-stone-300 transition-colors duration-200"
//           >
//             <div className="flex items-center justify-between mb-4">
//               <div className="flex items-center space-x-4">
//                 <div className="w-12 h-12 bg-stone-100 rounded-lg flex items-center justify-center">
//                   <DollarSign className="w-6 h-6 text-stone-600" />
//                 </div>
//                 <div>
//                   <h3 className="font-medium text-stone-800">
//                     {transaction.artwork}
//                   </h3>
//                   <p className="text-sm text-stone-600">
//                     by {transaction.artist}
//                   </p>
//                   <p className="text-xs text-stone-500">
//                     Transaction ID: {transaction.id}
//                   </p>
//                 </div>
//               </div>
//               <div className="text-right">
//                 <p className="font-medium text-stone-800">
//                   ${transaction.amount.toLocaleString()}
//                 </p>
//                 <StatusBadge status={transaction.status} />
//               </div>
//             </div>
//             <div className="flex items-center justify-between text-sm text-stone-600">
//               <div className="flex items-center space-x-4">
//                 <span>{new Date(transaction.date).toLocaleDateString()}</span>
//                 <span>{transaction.paymentMethod}</span>
//               </div>
//               <button className="flex items-center space-x-1 text-amber-600 hover:text-amber-700 transition-colors duration-200">
//                 <Eye className="w-4 h-4" />
//                 <span>View Details</span>
//               </button>
//             </div>
//           </div>
//         ))}

//         {transactions.length === 0 && (
//           <div className="text-center py-12">
//             <Clock className="w-16 h-16 text-stone-300 mx-auto mb-4" />
//             <h3 className="text-lg font-medium text-stone-800 mb-2">
//               No transactions yet
//             </h3>
//             <p className="text-stone-600">
//               Your purchase history will appear here
//             </p>
//           </div>
//         )}
//       </div>

//       {visibleTransactions < transactions.length && (
//         <div className="text-center py-8">
//           <button
//             onClick={loadMoreTransactions}
//             className="px-6 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 transition-colors duration-200 rounded"
//           >
//             Load More Transactions ({transactions.length - visibleTransactions}{" "}
//             remaining)
//           </button>
//         </div>
//       )}
//     </div>
//   );

//   const BillingInfoTab = () => (
//     <div className="space-y-6">
//       <p className="text-stone-600">
//         Update your billing information for invoices and receipts
//       </p>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <Input
//           icon={User}
//           label="First Name"
//           value={billingInfo.firstName}
//           onChange={(e) => updateBillingInfo("firstName", e.target.value)}
//         />
//         <Input
//           label="Last Name"
//           value={billingInfo.lastName}
//           onChange={(e) => updateBillingInfo("lastName", e.target.value)}
//         />
//         <Input
//           icon={Mail}
//           type="email"
//           label="Email"
//           value={billingInfo.email}
//           onChange={(e) => updateBillingInfo("email", e.target.value)}
//         />
//         <Input
//           icon={Phone}
//           type="tel"
//           label="Phone"
//           value={billingInfo.phone}
//           onChange={(e) => updateBillingInfo("phone", e.target.value)}
//         />
//       </div>

//       <Input
//         icon={MapPin}
//         label="Address"
//         value={billingInfo.address}
//         onChange={(e) => updateBillingInfo("address", e.target.value)}
//       />

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <Input
//           label="City"
//           value={billingInfo.city}
//           onChange={(e) => updateBillingInfo("city", e.target.value)}
//         />
//         <Input
//           label="State"
//           value={billingInfo.state}
//           onChange={(e) => updateBillingInfo("state", e.target.value)}
//         />
//         <Input
//           label="ZIP Code"
//           value={billingInfo.zipCode}
//           onChange={(e) => updateBillingInfo("zipCode", e.target.value)}
//         />
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-stone-700 mb-2">
//           Country
//         </label>
//         <select
//           value={billingInfo.country}
//           onChange={(e) => updateBillingInfo("country", e.target.value)}
//           className="w-full p-3 border border-stone-300 rounded focus:border-amber-600 focus:outline-none transition-colors duration-200 hover:border-stone-400"
//         >
//           <option value="United States">United States</option>
//           <option value="Canada">Canada</option>
//           <option value="United Kingdom">United Kingdom</option>
//           <option value="France">France</option>
//           <option value="Germany">Germany</option>
//           <option value="Italy">Italy</option>
//         </select>
//       </div>
//     </div>
//   );

//   const renderTabContent = () => {
//     switch (activeTab) {
//       case "cards":
//         return <PaymentMethodsTab />;
//       case "history":
//         return <TransactionHistoryTab />;
//       case "billing":
//         return <BillingInfoTab />;
//       default:
//         return <PaymentMethodsTab />;
//     }
//   };

//   return (
//     <main className="min-h-screen bg-stone-50">
//       {/* Notification */}
//       {showNotification && (
//         <div
//           className="fixed top-4 right-4 z-50"
//           style={{
//             opacity: 0,
//             animation: "slideInRight 0.5s ease-out forwards",
//           }}
//         >
//           <div className="flex items-center space-x-2 px-6 py-3 bg-green-500 text-white rounded-lg shadow-lg">
//             <Check className="w-5 h-5" />
//             <span>{notificationMessage}</span>
//           </div>
//         </div>
//       )}

//       {/* Hero */}
//       <section className="relative py-24 bg-gradient-to-br from-stone-100 via-amber-50/30 to-stone-200">
//         <div className="container mx-auto px-4 max-w-6xl">
//           <div
//             className="text-center"
//             style={{
//               opacity: 0,
//               animation: "fadeInUp 1s ease-out forwards",
//             }}
//           >
//             <div
//               className="h-px bg-amber-600 mx-auto mb-8"
//               style={{
//                 width: 0,
//                 animation: "expandWidth 0.8s ease-out 0.3s forwards",
//               }}
//             />
//             <h1 className="font-serif text-5xl md:text-6xl font-light mb-6 text-stone-800 tracking-wide">
//               Payments
//             </h1>
//             <p className="text-lg text-stone-600 font-light max-w-2xl mx-auto leading-relaxed">
//               Secure payment management for your art collection
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Content */}
//       <div className="container mx-auto px-4 max-w-6xl py-20">
//         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
//           {/* Sidebar */}
//           <div className="lg:col-span-1">
//             <div
//               className="bg-white border border-stone-200 rounded-lg p-6"
//               style={{
//                 opacity: 0,
//                 animation: "fadeInLeft 0.6s ease-out 0.2s forwards",
//               }}
//             >
//               <nav className="space-y-2">
//                 {tabs.map((tab, index) => (
//                   <button
//                     key={tab.id}
//                     onClick={() => setActiveTab(tab.id)}
//                     className={`flex items-center space-x-3 w-full p-4 text-left rounded transition-colors duration-200 ${
//                       activeTab === tab.id
//                         ? "bg-stone-100 text-stone-900 border border-stone-200"
//                         : "text-stone-600 hover:bg-stone-50 hover:text-stone-800"
//                     }`}
//                     style={{
//                       opacity: 0,
//                       animation: `fadeInUp 0.6s ease-out ${
//                         0.3 + index * 0.1
//                       }s forwards`,
//                     }}
//                   >
//                     <tab.icon
//                       className={`w-5 h-5 ${
//                         activeTab === tab.id ? "text-amber-600" : ""
//                       }`}
//                     />
//                     <span className="font-medium">{tab.name}</span>
//                   </button>
//                 ))}
//               </nav>
//             </div>
//           </div>

//           {/* Main Content */}
//           <div className="lg:col-span-3">
//             <div
//               className="bg-white border border-stone-200 rounded-lg p-8"
//               style={{
//                 opacity: 0,
//                 animation: "fadeInRight 0.6s ease-out 0.4s forwards",
//               }}
//             >
//               <div className="flex items-center justify-between mb-8">
//                 <h2 className="font-serif text-2xl text-stone-800">
//                   {tabs.find((tab) => tab.id === activeTab)?.name}
//                 </h2>
//                 {activeTab === "billing" && (
//                   <button
//                     onClick={handleSave}
//                     className="flex items-center space-x-2 px-6 py-3 bg-stone-900 text-white hover:bg-amber-600 transition-colors duration-200 rounded"
//                   >
//                     <Check className="w-4 h-4" />
//                     <span>Save Changes</span>
//                   </button>
//                 )}
//               </div>
//               <div
//                 key={activeTab}
//                 style={{
//                   opacity: 0,
//                   animation: "fadeInUp 0.5s ease-out 0.1s forwards",
//                 }}
//               >
//                 {renderTabContent()}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes fadeInUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes fadeInLeft {
//           from {
//             opacity: 0;
//             transform: translateX(-30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         @keyframes fadeInRight {
//           from {
//             opacity: 0;
//             transform: translateX(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         @keyframes slideInRight {
//           from {
//             opacity: 0;
//             transform: translateX(100%);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         @keyframes expandWidth {
//           from {
//             width: 0;
//           }
//           to {
//             width: 80px;
//           }
//         }
//       `}</style>
//     </main>
//   );
// };

// export default Payments;
