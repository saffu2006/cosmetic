import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar.jsx';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const [showBilling, setShowBilling] = useState(false);
  const [address, setAddress] = useState({
    name: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    pincode: ''
  });

  const handleAddressChange = (field, value) => {
    setAddress(prev => ({ ...prev, [field]: value }));
  };

  const generateBill = async () => {
    const billNo = `BILL${Date.now()}`;
    const billData = {
      userId: 'guest',
      username: address.name,
      items: cartItems.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price
      })),
      totalAmount: getTotalPrice()
    };
    
    try {
      // Save to backend
      console.log('Sending bill data:', billData);
      const response = await fetch('http://localhost:8000/api/bills/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(billData)
      });
      
      const result = await response.json();
      console.log('Backend response:', result);
      if (result.success) {
        console.log('✅ Bill saved to database successfully!');
      } else {
        console.error('❌ Failed to save bill:', result.message);
      }
    } catch (error) {
      console.error('❌ Network error saving bill:', error);
    }
    
    // Generate PDF bill
    await generatePDFBill(billNo, billData);
  };

  const generatePDFBill = async (billNo, billData) => {
    // Create bill HTML content
    const billHTML = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: white;">
        <div style="text-align: center; margin-bottom: 30px; border-bottom: 3px solid #B76E79; padding-bottom: 20px;">
          <h1 style="color: #B76E79; margin: 0; font-size: 28px;">COSMETIC STORE</h1>
          <p style="color: #8B4C5C; margin: 5px 0; font-style: italic;">Premium Beauty Products</p>
        </div>
        
        <div style="display: flex; justify-content: space-between; margin-bottom: 30px;">
          <div>
            <h3 style="color: #B76E79; margin: 0 0 10px 0;">INVOICE</h3>
            <p style="margin: 5px 0;"><strong>Bill No:</strong> ${billNo}</p>
            <p style="margin: 5px 0;"><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
          </div>
          <div style="text-align: right;">
            <h4 style="color: #B76E79; margin: 0 0 10px 0;">Bill To:</h4>
            <p style="margin: 5px 0;"><strong>${address.name}</strong></p>
            <p style="margin: 5px 0;">${address.phone}</p>
          </div>
        </div>
        
        <div style="margin-bottom: 30px; padding: 15px; background: #f9f9f9; border-radius: 8px;">
          <h4 style="color: #B76E79; margin: 0 0 10px 0;">Delivery Address:</h4>
          <p style="margin: 5px 0;">${address.street}</p>
          <p style="margin: 5px 0;">${address.city}, ${address.state} - ${address.pincode}</p>
        </div>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
          <thead>
            <tr style="background: #B76E79; color: white;">
              <th style="padding: 12px; text-align: left; border: 1px solid #ddd;">Item</th>
              <th style="padding: 12px; text-align: center; border: 1px solid #ddd;">Qty</th>
              <th style="padding: 12px; text-align: right; border: 1px solid #ddd;">Price</th>
              <th style="padding: 12px; text-align: right; border: 1px solid #ddd;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${cartItems.map(item => `
              <tr>
                <td style="padding: 12px; border: 1px solid #ddd;">${item.name}</td>
                <td style="padding: 12px; text-align: center; border: 1px solid #ddd;">${item.quantity}</td>
                <td style="padding: 12px; text-align: right; border: 1px solid #ddd;">₹${item.price}</td>
                <td style="padding: 12px; text-align: right; border: 1px solid #ddd;">₹${item.price * item.quantity}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        
        <div style="text-align: right; margin-bottom: 30px;">
          <div style="display: inline-block; background: #B76E79; color: white; padding: 15px 25px; border-radius: 8px;">
            <h3 style="margin: 0; font-size: 20px;">Total: ₹${getTotalPrice()}</h3>
          </div>
        </div>
        
        <div style="text-align: center; margin-top: 40px; padding-top: 20px; border-top: 2px solid #B76E79;">
          <p style="color: #B76E79; font-weight: bold; margin: 0;">Thank you for shopping with us!</p>
          <p style="color: #8B4C5C; margin: 5px 0; font-size: 14px;">For support: mohamedsafwaan40@gmail.com | 9940342407</p>
        </div>
      </div>
    `;
    
    // Create temporary div for PDF generation
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = billHTML;
    tempDiv.style.position = 'absolute';
    tempDiv.style.left = '-9999px';
    document.body.appendChild(tempDiv);
    
    try {
      const canvas = await html2canvas(tempDiv, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      
      let position = 0;
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      pdf.save(`bill_${billNo}.pdf`);
    } catch (error) {
      console.error('PDF generation failed:', error);
      alert('PDF generation failed. Please try again.');
    } finally {
      document.body.removeChild(tempDiv);
    }
  };

  const handlePlaceOrder = async () => {
    if (!address.name || !address.phone || !address.street || !address.city) {
      alert('Please fill all address fields!');
      return;
    }
    await generateBill();
    alert('Order placed successfully! PDF bill downloaded and saved to database.');
    clearCart();
    setShowBilling(false);
  };

  const handleBuyAll = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    setShowBilling(true);
  };

  return (
    <div className="cart-page">
      <Navbar />
      <Header />
      
      <div className="cart-hero">
        <h1 className="cart-title">Shopping Cart</h1>
        <div className="cart-subtitle">Review your selected items</div>
        <div className="title-decoration"></div>
      </div>

      <div className="cart-content">
        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h3>Your cart is empty</h3>
            <p>Add some products to get started!</p>
            <Link to="/">
              <button className="continue-shopping-btn">Continue Shopping</button>
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item, index) => (
                <div key={index} className="cart-item">
                  <div className="item-info">
                    <h4>{item.name}</h4>
                    <p className="item-price">₹{item.price}</p>
                  </div>
                  <div className="quantity-controls">
                    <button 
                      className="qty-btn" 
                      onClick={() => updateQuantity(item.name, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      className="qty-btn" 
                      onClick={() => updateQuantity(item.name, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <div className="item-total">
                    ₹{item.price * item.quantity}
                  </div>
                  <button 
                    className="remove-btn"
                    onClick={() => removeFromCart(item.name)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            
            <div className="cart-summary">
              <div className="total-section">
                <h3>Total: ₹{getTotalPrice()}</h3>
                <button className="buy-all-btn" onClick={handleBuyAll}>
                  Proceed to Checkout
                </button>
                <button className="clear-cart-btn" onClick={clearCart}>
                  Clear Cart
                </button>
              </div>
            </div>

            {showBilling && (
              <div className="billing-section">
                <h3>Delivery Address</h3>
                <div className="address-form">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={address.name}
                    onChange={(e) => handleAddressChange('name', e.target.value)}
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={address.phone}
                    onChange={(e) => handleAddressChange('phone', e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Street Address"
                    value={address.street}
                    onChange={(e) => handleAddressChange('street', e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="City"
                    value={address.city}
                    onChange={(e) => handleAddressChange('city', e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="State"
                    value={address.state}
                    onChange={(e) => handleAddressChange('state', e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Pincode"
                    value={address.pincode}
                    onChange={(e) => handleAddressChange('pincode', e.target.value)}
                  />
                </div>
                <div className="billing-actions">
                  <button className="place-order-btn" onClick={handlePlaceOrder}>
                    Place Order & Download PDF Bill
                  </button>
                  <button className="cancel-btn" onClick={() => setShowBilling(false)}>
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </>
        )}
        
        <div className="back-section">
          <Link to="/">
            <button className="back-home-btn">← Continue Shopping</button>
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Cart;