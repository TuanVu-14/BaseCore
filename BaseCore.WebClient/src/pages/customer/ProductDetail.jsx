import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { productApi } from '../../services/api';
import { useCart } from '../../contexts/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();

    useEffect(() => {
        loadProduct();
    }, [id]);

    const loadProduct = async () => {
        try {
            const res = await productApi.getById(id);
            setProduct(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = () => {
        addToCart(product, null, quantity);
        alert('Đã thêm vào giỏ hàng');
    };

    if (loading) return <div className="text-center"><div className="spinner-border"></div></div>;
    if (!product) return <div className="alert alert-danger">Không tìm thấy sản phẩm</div>;

    const hasDiscount = product.oldPrice && product.oldPrice > product.price;
    const discountPercent = product.discountPercent || (hasDiscount ? Math.round((product.oldPrice - product.price) / product.oldPrice * 100) : 0);
    let specifications = [];
    try {
        specifications = product.specifications ? JSON.parse(product.specifications) : [];
    } catch(e) { specifications = []; }

    return (
        <div className="row">
            <div className="col-md-5">
                <img src={product.imageUrl || 'https://placehold.co/400x400?text=No+Image'} className="img-fluid rounded" alt={product.name} />
            </div>
            <div className="col-md-7">
                <h2>{product.name}</h2>
                <p className="text-muted">Thương hiệu: {product.brand || 'Chính hãng'}</p>
                
                <div className="mb-3">
                    {hasDiscount ? (
                        <>
                            <span className="text-danger fs-1 fw-bold">{product.price.toLocaleString()}₫</span>
                            <span className="text-muted text-decoration-line-through ms-2 fs-5">{product.oldPrice.toLocaleString()}₫</span>
                            <span className="badge bg-danger ms-2 fs-6">-{discountPercent}%</span>
                        </>
                    ) : (
                        <span className="text-danger fs-1 fw-bold">{product.price.toLocaleString()}₫</span>
                    )}
                </div>

                {product.installmentAvailable && (
                    <div className="alert alert-success py-2">
                        <i className="fas fa-credit-card me-2"></i> Trả góp 0% - 0đ phụ phí - Kỳ hạn đến 12 tháng
                    </div>
                )}

                {product.pointReward > 0 && (
                    <div className="alert alert-warning py-2">
                        <i className="fas fa-coins me-2"></i> PMH {product.pointReward.toLocaleString()}₫
                    </div>
                )}

                {specifications.length > 0 && (
                    <div className="mb-3">
                        <strong>Thông số nổi bật:</strong>
                        <div className="mt-2">
                            {specifications.map((spec, idx) => (
                                <span key={idx} className="badge bg-secondary me-2 mb-2 p-2">{spec}</span>
                            ))}
                        </div>
                    </div>
                )}

                <p><strong>Tồn kho:</strong> {product.stock}</p>
                <p>{product.description}</p>

                <div className="row align-items-center mt-3">
                    <div className="col-auto">
                        <input type="number" className="form-control" value={quantity} min="1" max={product.stock}
                            onChange={(e) => setQuantity(parseInt(e.target.value))} style={{width: '80px'}} />
                    </div>
                    <div className="col-auto">
                        <button className="btn btn-primary btn-lg" onClick={handleAddToCart} disabled={product.stock === 0}>
                            <i className="fas fa-cart-plus"></i> Thêm vào giỏ
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;