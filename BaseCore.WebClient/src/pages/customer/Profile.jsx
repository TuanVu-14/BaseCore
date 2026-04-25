// src/pages/customer/Profile.jsx
import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { userApi } from '../../services/api';

const Profile = () => {
    const { user, login } = useAuth();
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        position: user?.position || '',
        contact: user?.contact || ''
    });
    const [passwordData, setPasswordData] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            await userApi.update(user.id, formData);
            // Cập nhật lại user trong context (có thể gọi lại login hoặc reload)
            setMessage('Cập nhật thành công');
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setError(err.response?.data?.message);
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setError('Mật khẩu mới không khớp');
            return;
        }
        try {
            await userApi.changePassword(user.id, {
                oldPassword: passwordData.oldPassword,
                newPassword: passwordData.newPassword
            });
            setMessage('Đổi mật khẩu thành công');
            setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            setError(err.response?.data?.message);
        }
    };

    return (
        <div className="row">
            <div className="col-md-6">
                <div className="card">
                    <div className="card-header">Thông tin cá nhân</div>
                    <div className="card-body">
                        {message && <div className="alert alert-success">{message}</div>}
                        {error && <div className="alert alert-danger">{error}</div>}
                        <form onSubmit={handleUpdateProfile}>
                            <div className="mb-3">
                                <label>Họ tên</label>
                                <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} />
                            </div>
                            <div className="mb-3">
                                <label>Email</label>
                                <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} />
                            </div>
                            <div className="mb-3">
                                <label>Số điện thoại</label>
                                <input type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleChange} />
                            </div>
                            <div className="mb-3">
                                <label>Địa chỉ liên hệ</label>
                                <textarea name="contact" className="form-control" value={formData.contact} onChange={handleChange} rows="2" />
                            </div>
                            <button type="submit" className="btn btn-primary">Cập nhật</button>
                        </form>
                    </div>
                </div>
            </div>
            <div className="col-md-6">
                <div className="card">
                    <div className="card-header">Đổi mật khẩu</div>
                    <div className="card-body">
                        <form onSubmit={handleChangePassword}>
                            <div className="mb-3">
                                <label>Mật khẩu cũ</label>
                                <input type="password" className="form-control" value={passwordData.oldPassword}
                                    onChange={(e) => setPasswordData({...passwordData, oldPassword: e.target.value})} required />
                            </div>
                            <div className="mb-3">
                                <label>Mật khẩu mới</label>
                                <input type="password" className="form-control" value={passwordData.newPassword}
                                    onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})} required />
                            </div>
                            <div className="mb-3">
                                <label>Xác nhận mật khẩu mới</label>
                                <input type="password" className="form-control" value={passwordData.confirmPassword}
                                    onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})} required />
                            </div>
                            <button type="submit" className="btn btn-warning">Đổi mật khẩu</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;