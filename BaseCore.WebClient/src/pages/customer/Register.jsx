// src/pages/customer/Register.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../../services/api';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        confirmPassword: '',
        name: '',
        email: '',
        phone: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Mật khẩu xác nhận không khớp');
            return;
        }

        setLoading(true);
        try {
            await authApi.register({
                username: formData.username,
                password: formData.password,
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                userType: 0  // khách hàng
            });
            navigate('/login', { state: { message: 'Đăng ký thành công, vui lòng đăng nhập' } });
        } catch (err) {
            setError(err.response?.data?.message || 'Đăng ký thất bại');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="row justify-content-center">
            <div className="col-md-6">
                <div className="card">
                    <div className="card-header">Đăng ký tài khoản</div>
                    <div className="card-body">
                        {error && <div className="alert alert-danger">{error}</div>}
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label>Tên đăng nhập</label>
                                <input type="text" name="username" className="form-control" required onChange={handleChange} />
                            </div>
                            <div className="mb-3">
                                <label>Mật khẩu</label>
                                <input type="password" name="password" className="form-control" required onChange={handleChange} />
                            </div>
                            <div className="mb-3">
                                <label>Xác nhận mật khẩu</label>
                                <input type="password" name="confirmPassword" className="form-control" required onChange={handleChange} />
                            </div>
                            <div className="mb-3">
                                <label>Họ tên</label>
                                <input type="text" name="name" className="form-control" onChange={handleChange} />
                            </div>
                            <div className="mb-3">
                                <label>Email</label>
                                <input type="email" name="email" className="form-control" onChange={handleChange} />
                            </div>
                            <div className="mb-3">
                                <label>Số điện thoại</label>
                                <input type="tel" name="phone" className="form-control" onChange={handleChange} />
                            </div>
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? 'Đang xử lý...' : 'Đăng ký'}
                            </button>
                            <Link to="/login" className="btn btn-link">Đã có tài khoản? Đăng nhập</Link>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;