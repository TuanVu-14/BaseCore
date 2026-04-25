// // src/components/CustomerLayout.jsx
// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { useCart } from '../contexts/CartContext';

// const CustomerLayout = ({ children }) => {
//     const { user, logout, isAuthenticated } = useAuth();
//     const { getTotalItems } = useCart();
//     const navigate = useNavigate();

//     const handleLogout = () => {
//         logout();
//         navigate('/login');
//     };

//     return (
//         <>
//             {/* Navbar */}
//             <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
//                 <div className="container">
//                     <Link className="navbar-brand" to="/">PhoneAccessory</Link>
//                     <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav">
//                         <span className="navbar-toggler-icon"></span>
//                     </button>
//                     <div className="collapse navbar-collapse" id="navbarNav">
//                         <ul className="navbar-nav me-auto">
//                             <li className="nav-item">
//                                 <Link className="nav-link" to="/">Trang chủ</Link>
//                             </li>
//                             <li className="nav-item">
//                                 <Link className="nav-link" to="/orders">Đơn hàng</Link>
//                             </li>
//                         </ul>
//                         <ul className="navbar-nav ms-auto">
//                             {isAuthenticated ? (
//                                 <>
//                                     <li className="nav-item">
//                                         <Link className="nav-link" to="/profile">
//                                             <i className="fas fa-user"></i> {user?.name || user?.username}
//                                         </Link>
//                                     </li>
//                                     <li className="nav-item">
//                                         <Link className="nav-link" to="/cart">
//                                             <i className="fas fa-shopping-cart"></i> 
//                                             Giỏ hàng ({getTotalItems()})
//                                         </Link>
//                                     </li>
//                                     <li className="nav-item">
//                                         <button className="btn btn-link nav-link" onClick={handleLogout}>
//                                             Đăng xuất
//                                         </button>
//                                     </li>
//                                 </>
//                             ) : (
//                                 <>
//                                     <li className="nav-item">
//                                         <Link className="nav-link" to="/login">Đăng nhập</Link>
//                                     </li>
//                                     <li className="nav-item">
//                                         <Link className="nav-link" to="/register">Đăng ký</Link>
//                                     </li>
//                                 </>
//                             )}
//                         </ul>
//                     </div>
//                 </div>
//             </nav>

//             {/* Main content */}
//             <main className="py-4">
//                 <div className="container">
//                     {children}
//                 </div>
//             </main>

//             {/* Footer */}
//             <footer className="bg-light text-center text-lg-start mt-auto">
//                 <div className="text-center p-3">
//                     © 2025 PhoneAccessory - Bán phụ kiện điện thoại chính hãng
//                 </div>
//             </footer>
//         </>
//     );
// };

// export default CustomerLayout;



// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { useCart } from '../contexts/CartContext';

// const CustomerLayout = ({ children }) => {
//     const { user, logout, isAuthenticated } = useAuth();
//     const { getTotalItems } = useCart();
//     const navigate = useNavigate();

//     const handleLogout = () => {
//         logout();
//         navigate('/login');
//     };

//     return (
//         <>
//             {/* Navbar */}
//             <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
//                 <div className="container">
//                     <Link className="navbar-brand" to="/customer">PhoneAccessory</Link>
//                     <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav">
//                         <span className="navbar-toggler-icon"></span>
//                     </button>
//                     <div className="collapse navbar-collapse" id="navbarNav">
//                         <ul className="navbar-nav me-auto">
//                             <li className="nav-item">
//                                 <Link className="nav-link" to="/customer">Trang chủ</Link>
//                             </li>
//                             <li className="nav-item">
//                                 <Link className="nav-link" to="/customer/orders">Đơn hàng</Link>
//                             </li>
//                         </ul>
//                         <ul className="navbar-nav ms-auto">
//                             {isAuthenticated ? (
//                                 <>
//                                     <li className="nav-item">
//                                         <Link className="nav-link" to="/customer/profile">
//                                             <i className="fas fa-user"></i> {user?.name || user?.username}
//                                         </Link>
//                                     </li>
//                                     <li className="nav-item">
//                                         <Link className="nav-link" to="/customer/cart">
//                                             <i className="fas fa-shopping-cart"></i> 
//                                             Giỏ hàng ({getTotalItems()})
//                                         </Link>
//                                     </li>
//                                     <li className="nav-item">
//                                         <button className="btn btn-link nav-link" onClick={handleLogout}>
//                                             Đăng xuất
//                                         </button>
//                                     </li>
//                                 </>
//                             ) : (
//                                 <>
//                                     <li className="nav-item">
//                                         <Link className="nav-link" to="/login">Đăng nhập</Link>
//                                     </li>
//                                     <li className="nav-item">
//                                         <Link className="nav-link" to="/register">Đăng ký</Link>
//                                     </li>
//                                 </>
//                             )}
//                         </ul>
//                     </div>
//                 </div>
//             </nav>

//             {/* Main content */}
//             <main className="py-4">
//                 <div className="container">
//                     {children}
//                 </div>
//             </main>

//             {/* Footer */}
//             <footer className="bg-light text-center text-lg-start mt-auto">
//                 <div className="text-center p-3">
//                     © 2025 PhoneAccessory - Bán phụ kiện điện thoại chính hãng
//                 </div>
//             </footer>
//         </>
//     );
// };

// export default CustomerLayout;


// src/components/CustomerLayout.jsx
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

const CustomerLayout = ({ children }) => {
    const { user, logout, isAuthenticated } = useAuth();
    const { getTotalItems } = useCart();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <>
            {/* Navbar */}
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
                <div className="container">
                    <Link className="navbar-brand fw-bold fs-3" to="/customer">
                        📱 PhoneAccessory
                    </Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMain">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarMain">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className={`nav-link ${isActive('/customer')}`} to="/customer">
                                    <i className="fas fa-home me-1"></i> Trang chủ
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className={`nav-link ${isActive('/customer/orders')}`} to="/customer/orders">
                                    <i className="fas fa-truck me-1"></i> Đơn hàng
                                </Link>
                            </li>
                        </ul>
                        <ul className="navbar-nav ms-auto">
                            {isAuthenticated ? (
                                <>
                                    <li className="nav-item">
                                        <Link className={`nav-link ${isActive('/customer/profile')}`} to="/customer/profile">
                                            <i className="fas fa-user-circle me-1"></i> {user?.name || user?.username}
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link position-relative" to="/customer/cart">
                                            <i className="fas fa-shopping-cart"></i>
                                            {getTotalItems() > 0 && (
                                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                                    {getTotalItems()}
                                                </span>
                                            )}
                                        </Link>
                                    </li>
                                    <li className="nav-item">
                                        <button className="btn btn-outline-light ms-2" onClick={handleLogout}>
                                            <i className="fas fa-sign-out-alt"></i> Đăng xuất
                                        </button>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/login">Đăng nhập</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/register">Đăng ký</Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Main content */}
            <main style={{ minHeight: '70vh' }}>
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-dark text-white pt-5 pb-4 mt-5">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4 mb-3">
                            <h5>📱 PhoneAccessory</h5>
                            <p className="text-muted">Phụ kiện điện thoại chính hãng, giá tốt, giao hàng nhanh.</p>
                        </div>
                        <div className="col-md-4 mb-3">
                            <h5>Liên hệ</h5>
                            <ul className="list-unstyled text-muted">
                                <li><i className="fas fa-map-marker-alt me-2"></i> 123 Đường Láng, Hà Nội</li>
                                <li><i className="fas fa-phone-alt me-2"></i> 0987.654.321</li>
                                <li><i className="fas fa-envelope me-2"></i> support@phoneaccessory.vn</li>
                            </ul>
                        </div>
                        <div className="col-md-4 mb-3">
                            <h5>Theo dõi</h5>
                            <div className="fs-4">
                                <a href="#" className="text-white me-3"><i className="fab fa-facebook"></i></a>
                                <a href="#" className="text-white me-3"><i className="fab fa-instagram"></i></a>
                                <a href="#" className="text-white"><i className="fab fa-zalo"></i></a>
                            </div>
                        </div>
                    </div>
                    <hr className="bg-secondary" />
                    <div className="text-center text-muted">
                        © 2025 PhoneAccessory - All rights reserved.
                    </div>
                </div>
            </footer>
        </>
    );
};

export default CustomerLayout;