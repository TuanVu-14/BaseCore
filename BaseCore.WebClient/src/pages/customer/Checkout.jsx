// // src/pages/customer/Checkout.jsx
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useCart } from '../../contexts/CartContext';
// import { orderApi } from '../../services/api';
// import { useAuth } from '../../contexts/AuthContext';

// const Checkout = () => {
//     const { cartItems, getTotalPrice, clearCart } = useCart();
//     const { user } = useAuth();
//     const navigate = useNavigate();
//     const [shippingAddress, setShippingAddress] = useState(user?.contact || '');
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState('');

//     if (cartItems.length === 0) {
//         navigate('/cart');
//         return null;
//     }

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setError('');

//         try {
//             const orderData = {
//                 shippingAddress,
//                 items: cartItems.map(item => ({
//                     productId: item.productId,
//                     variantId: item.variantId,
//                     quantity: item.quantity,
//                     unitPrice: item.price
//                 }))
//             };
//             const res = await orderApi.create(orderData);
//             clearCart();
//             navigate(`/orders?success=true`);
//         } catch (err) {
//             setError(err.response?.data?.message || 'Đặt hàng thất bại');
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="row">
//             <div className="col-md-8">
//                 <div className="card">
//                     <div className="card-header">Thông tin thanh toán</div>
//                     <div className="card-body">
//                         {error && <div className="alert alert-danger">{error}</div>}
//                         <form onSubmit={handleSubmit}>
//                             <div className="mb-3">
//                                 <label>Địa chỉ giao hàng</label>
//                                 <textarea className="form-control" rows="3" required value={shippingAddress}
//                                     onChange={(e) => setShippingAddress(e.target.value)} />
//                             </div>
//                             <button type="submit" className="btn btn-primary" disabled={loading}>
//                                 {loading ? 'Đang xử lý...' : 'Đặt hàng'}
//                             </button>
//                         </form>
//                     </div>
//                 </div>
//             </div>
//             <div className="col-md-4">
//                 <div className="card">
//                     <div className="card-header">Đơn hàng của bạn</div>
//                     <div className="card-body">
//                         {cartItems.map(item => (
//                             <div key={`${item.productId}-${item.variantId}`} className="mb-2">
//                                 {item.productName} x{item.quantity} = {(item.price * item.quantity).toLocaleString()} VND
//                             </div>
//                         ))}
//                         <hr />
//                         <h5>Tổng: {getTotalPrice().toLocaleString()} VND</h5>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Checkout;



// src/pages/customer/Checkout.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { orderApi } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

const Checkout = () => {
    const { cartItems, getTotalPrice, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [shippingAddress, setShippingAddress] = useState(user?.contact || '');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    if (cartItems.length === 0) {
        navigate('/customer/cart');
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const orderData = {
                shippingAddress,
                items: cartItems.map(item => ({
                    productId: item.productId,
                    variantId: item.variantId,
                    quantity: item.quantity,
                    unitPrice: item.price
                }))
            };
            const res = await orderApi.create(orderData);
            clearCart();
            navigate('/customer/orders?success=true');
        } catch (err) {
            setError(err.response?.data?.message || 'Đặt hàng thất bại');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="row">
            <div className="col-md-8">
                <div className="card">
                    <div className="card-header">Thông tin thanh toán</div>
                    <div className="card-body">
                        {error && <div className="alert alert-danger">{error}</div>}
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label>Địa chỉ giao hàng</label>
                                <textarea className="form-control" rows="3" required value={shippingAddress}
                                    onChange={(e) => setShippingAddress(e.target.value)} />
                            </div>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? 'Đang xử lý...' : 'Đặt hàng'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <div className="col-md-4">
                <div className="card">
                    <div className="card-header">Đơn hàng của bạn</div>
                    <div className="card-body">
                        {cartItems.map(item => (
                            <div key={`${item.productId}-${item.variantId}`} className="mb-2">
                                {item.productName} x{item.quantity} = {(item.price * item.quantity).toLocaleString()} VND
                            </div>
                        ))}
                        <hr />
                        <h5>Tổng: {getTotalPrice().toLocaleString()} VND</h5>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;