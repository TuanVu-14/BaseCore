// src/pages/customer/Orders.jsx
import React, { useState, useEffect } from 'react';
import { orderApi } from '../../services/api';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            const res = await orderApi.getMyOrders();
            setOrders(res.data || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="text-center"><div className="spinner-border"></div></div>;

    return (
        <>
            <h2>Lịch sử đơn hàng</h2>
            {orders.length === 0 ? (
                <div className="alert alert-info">Bạn chưa có đơn hàng nào.</div>
            ) : (
                <div className="list-group">
                    {orders.map(order => (
                        <div className="list-group-item" key={order.id}>
                            <div className="d-flex justify-content-between">
                                <h5>Mã đơn: #{order.id}</h5>
                                <span className={`badge bg-${order.status === 'Completed' ? 'success' : 'warning'}`}>{order.status}</span>
                            </div>
                            <p>Ngày đặt: {new Date(order.orderDate).toLocaleString()}</p>
                            <p>Tổng tiền: {order.totalAmount?.toLocaleString()} VND</p>
                            <p>Địa chỉ: {order.shippingAddress}</p>
                            <button className="btn btn-sm btn-outline-info" data-bs-toggle="collapse" data-bs-target={`#order-${order.id}`}>
                                Xem chi tiết
                            </button>
                            <div className="collapse mt-2" id={`order-${order.id}`}>
                                <table className="table table-sm">
                                    <thead>
                                        <tr><th>Sản phẩm</th><th>Số lượng</th><th>Đơn giá</th><th>Thành tiền</th></tr>
                                    </thead>
                                    <tbody>
                                        {order.orderDetails?.map(detail => (
                                            <tr key={detail.id}>
                                                <td>{detail.product?.name}</td>
                                                <td>{detail.quantity}</td>
                                                <td>{detail.unitPrice?.toLocaleString()} VND</td>
                                                <td>{(detail.quantity * detail.unitPrice).toLocaleString()} VND</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
};

export default Orders;