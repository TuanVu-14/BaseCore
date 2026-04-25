// // src/pages/customer/Cart.jsx
// import React from 'react';
// import { Link } from 'react-router-dom';
// import { useCart } from '../../contexts/CartContext';

// const Cart = () => {
//     const { cartItems, updateQuantity, removeFromCart, getTotalPrice } = useCart();

//     if (cartItems.length === 0) {
//         return (
//             <div className="alert alert-info">
//                 Giỏ hàng trống. <Link to="/">Tiếp tục mua sắm</Link>
//             </div>
//         );
//     }

//     return (
//         <>
//             <h2>Giỏ hàng của bạn</h2>
//             <table className="table table-bordered">
//                 <thead>
//                     <tr>
//                         <th>Sản phẩm</th>
//                         <th>Đơn giá</th>
//                         <th>Số lượng</th>
//                         <th>Thành tiền</th>
//                         <th></th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {cartItems.map(item => (
//                         <tr key={`${item.productId}-${item.variantId}`}>
//                             <td>
//                                 <img src={item.imageUrl || 'https://via.placeholder.com/50'} width="50" className="me-2" alt={item.productName} />
//                                 {item.productName}
//                             </td>
//                             <td>{item.price.toLocaleString()} VND</td>
//                             <td>
//                                 <input type="number" className="form-control w-50" value={item.quantity} min="1"
//                                     onChange={(e) => updateQuantity(item.productId, item.variantId, parseInt(e.target.value))} />
//                             </td>
//                             <td>{(item.price * item.quantity).toLocaleString()} VND</td>
//                             <td>
//                                 <button className="btn btn-sm btn-danger" onClick={() => removeFromCart(item.productId, item.variantId)}>
//                                     <i className="fas fa-trash"></i>
//                                 </button>
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//                 <tfoot>
//                     <tr>
//                         <td colSpan="3" className="text-end"><strong>Tổng cộng:</strong></td>
//                         <td><strong>{getTotalPrice().toLocaleString()} VND</strong></td>
//                         <td></td>
//                     </tr>
//                 </tfoot>
//             </table>
//             <div className="d-flex justify-content-between">
//                 <Link to="/" className="btn btn-secondary">Tiếp tục mua</Link>
//                 <Link to="/checkout" className="btn btn-success">Tiến hành thanh toán</Link>
//             </div>
//         </>
//     );
// };

// export default Cart;


// src/pages/customer/Cart.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';

const Cart = () => {
    const { cartItems, updateQuantity, removeFromCart, getTotalPrice } = useCart();

    if (cartItems.length === 0) {
        return (
            <div className="alert alert-info">
                Giỏ hàng trống. <Link to="/customer">Tiếp tục mua sắm</Link>
            </div>
        );
    }

    return (
        <>
            <h2>Giỏ hàng của bạn</h2>
            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>Sản phẩm</th>
                        <th>Đơn giá</th>
                        <th>Số lượng</th>
                        <th>Thành tiền</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {cartItems.map(item => (
                        <tr key={`${item.productId}-${item.variantId}`}>
                            <td>
                                <img src={item.imageUrl || 'https://via.placeholder.com/50'} width="50" className="me-2" alt={item.productName} />
                                {item.productName}
                            </td>
                            <td>{item.price.toLocaleString()} VND</td>
                            <td>
                                <input type="number" className="form-control w-50" value={item.quantity} min="1"
                                    onChange={(e) => updateQuantity(item.productId, item.variantId, parseInt(e.target.value))} />
                            </td>
                            <td>{(item.price * item.quantity).toLocaleString()} VND</td>
                            <td>
                                <button className="btn btn-sm btn-danger" onClick={() => removeFromCart(item.productId, item.variantId)}>
                                    <i className="fas fa-trash"></i>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
                <tfoot>
                    <tr>
                        <td colSpan="3" className="text-end"><strong>Tổng cộng:</strong></td>
                        <td><strong>{getTotalPrice().toLocaleString()} VND</strong></td>
                        <td></td>
                    </tr>
                </tfoot>
            </table>
            <div className="d-flex justify-content-between">
                <Link to="/customer" className="btn btn-secondary">Tiếp tục mua</Link>
                <Link to="/customer/checkout" className="btn btn-success">Tiến hành thanh toán</Link>
            </div>
        </>
    );
};

export default Cart;