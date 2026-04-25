// src/pages/customer/Home.jsx

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productApi, categoryApi } from '../../services/api';

const Home = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [keyword, setKeyword] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const pageSize = 12;

    useEffect(() => {
        loadCategories();
    }, []);

    useEffect(() => {
        loadProducts();
    }, [page, keyword, selectedCategory]);

    const loadCategories = async () => {
        try {
            const res = await categoryApi.getAll();
            setCategories(res.data || []);
        } catch (err) {
            console.error(err);
        }
    };

    const loadProducts = async () => {
        setLoading(true);
        try {
            const params = {
                keyword: keyword || undefined,
                categoryId: selectedCategory || undefined,
                page,
                pageSize
            };
            const res = await productApi.search(params);
            setProducts(res.data.items || res.data.data || []);
            setTotalPages(res.data.totalPages || 0);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(1);
    };

    // Hero banner style
    const heroStyle = {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '0 0 2rem 2rem',
        color: 'white'
    };

    return (
        <>
            {/* Hero Banner */}
            <div style={heroStyle} className="py-5 mb-5">
                <div className="container py-5 text-center">
                    <h1 className="display-4 fw-bold mb-3">Phụ kiện chính hãng</h1>
                    <p className="lead mb-4">Ốp lưng, cáp sạc, kính cường lực, sạc dự phòng – Giá tốt, chất lượng đảm bảo</p>
                    <form onSubmit={handleSearch} className="row g-2 justify-content-center">
                        <div className="col-md-5">
                            <input
                                type="text"
                                className="form-control form-control-lg"
                                placeholder="Bạn cần tìm gì?..."
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                            />
                        </div>
                        <div className="col-md-3">
                            <select className="form-select form-select-lg" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                                <option value="">Tất cả danh mục</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-auto">
                            <button type="submit" className="btn btn-light btn-lg px-4">
                                <i className="fas fa-search"></i> Tìm kiếm
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="container">
                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }}></div>
                        <p className="mt-3">Đang tải sản phẩm...</p>
                    </div>
                ) : (
                    <>
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h2 className="fw-bold">
                                <i className="fas fa-store me-2"></i> Sản phẩm nổi bật
                            </h2>
                            {keyword || selectedCategory ? (
                                <span className="text-muted">Kết quả tìm kiếm</span>
                            ) : null}
                        </div>

                        <div className="row g-4">
                            {products.map(product => (
                                <div className="col-md-6 col-lg-3" key={product.id}>
                                    <div className="card h-100 shadow-sm border-0 product-card">
                                        <div className="position-relative overflow-hidden" style={{ height: '200px' }}>
                                            <img
                                                src={product.imageUrl || 'https://placehold.co/300x200?text=No+Image'}
                                                className="card-img-top h-100 w-100 object-fit-cover"
                                                alt={product.name}
                                                style={{ transition: 'transform 0.3s ease' }}
                                            />
                                            {product.stock <= 0 && (
                                                <div className="position-absolute top-0 start-0 bg-danger text-white px-3 py-1 m-2 rounded">Hết hàng</div>
                                            )}
                                        </div>
                                        <div className="card-body d-flex flex-column">
                                            <h5 className="card-title text-truncate">{product.name}</h5>
                                            <p className="card-text text-primary fw-bold fs-5">
                                                {product.price?.toLocaleString()}₫
                                            </p>
                                            <p className="card-text small text-muted">
                                                <i className="fas fa-boxes"></i> Còn {product.stock}
                                            </p>
                                            <Link
                                                to={`/customer/product/${product.id}`}
                                                className="btn btn-outline-primary mt-auto rounded-pill"
                                            >
                                                Xem chi tiết <i className="fas fa-arrow-right ms-1"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {products.length === 0 && (
                            <div className="alert alert-warning text-center py-5">
                                <i className="fas fa-search fa-2x mb-3"></i>
                                <p>Không tìm thấy sản phẩm nào. Vui lòng thử lại với từ khóa khác.</p>
                            </div>
                        )}

                        {totalPages > 1 && (
                            <nav className="mt-5">
                                <ul className="pagination justify-content-center">
                                    <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                                        <button className="page-link" onClick={() => setPage(p => p - 1)}>« Trước</button>
                                    </li>
                                    {[...Array(Math.min(totalPages, 5))].map((_, idx) => {
                                        let p = idx + 1;
                                        if (totalPages > 5 && page > 3) p = page - 2 + idx;
                                        if (p <= totalPages && p >= 1)
                                            return (
                                                <li key={p} className={`page-item ${page === p ? 'active' : ''}`}>
                                                    <button className="page-link" onClick={() => setPage(p)}>{p}</button>
                                                </li>
                                            );
                                        return null;
                                    })}
                                    <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                                        <button className="page-link" onClick={() => setPage(p => p + 1)}>Sau »</button>
                                    </li>
                                </ul>
                            </nav>
                        )}
                    </>
                )}
            </div>

            <style jsx>{`
                .product-card {
                    transition: transform 0.2s, box-shadow 0.2s;
                }
                .product-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 0.5rem 1rem rgba(0,0,0,0.15) !important;
                }
                .object-fit-cover {
                    object-fit: cover;
                }
                @media (max-width: 768px) {
                    .hero-banner {
                        padding: 2rem 0;
                    }
                }
            `}</style>
        </>
    );
};

export default Home;