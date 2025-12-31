import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Profile = () => {
    const { user, updateUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
    });
    
    const [passwordData, setPasswordData] = useState({
        oldPassword: '',
        newPassword: '',
    });

    useEffect(() => {
        if (user) {
            setFormData({ fullName: user.fullName, email: user.email });
        }
    }, [user]);

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.put('/users/profile', formData);
            updateUser(data.data);
            toast.success('Profile updated');
            setIsEditing(false);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Update failed');
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        try {
            await api.put('/users/change-password', passwordData);
            toast.success('Password changed successfully');
            setPasswordData({ oldPassword: '', newPassword: '' });
        } catch (error) {
            toast.error(error.response?.data?.message || 'Password change failed');
        }
    };

    return (
        <div className="container" style={{ maxWidth: '800px' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1>Account Settings</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Manage your profile details and security settings.</p>
            </div>
            
            <div className="card" style={{ maxWidth: '100%', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                    <h3 style={{ margin: 0 }}>Profile Information</h3>
                    {!isEditing && <button onClick={() => setIsEditing(true)}>Edit</button>}
                </div>

                <form onSubmit={handleProfileUpdate}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                             <label>Full Name</label>
                             <input 
                                 type="text" 
                                 value={formData.fullName} 
                                 onChange={(e) => setFormData({...formData, fullName: e.target.value})} 
                                 disabled={!isEditing}
                             />
                        </div>
                        <div>
                             <label>Email Address</label>
                             <input 
                                 type="email" 
                                 value={formData.email} 
                                 onChange={(e) => setFormData({...formData, email: e.target.value})} 
                                 disabled={!isEditing}
                             />
                        </div>
                    </div>

                    {isEditing && (
                        <div style={{ display: 'flex', gap: '10px', marginTop: '1rem' }}>
                            <button type="submit" className="primary">Save Changes</button>
                            <button type="button" onClick={() => { setIsEditing(false); setFormData({ fullName: user.fullName, email: user.email }); }}>Cancel</button>
                        </div>
                    )}
                </form>
            </div>

            <div className="card" style={{ maxWidth: '100%' }}>
                <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                    <h3 style={{ margin: 0 }}>Security</h3>
                </div>
                <form onSubmit={handlePasswordChange}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label>Current Password</label>
                            <input type="password" value={passwordData.oldPassword} onChange={(e) => setPasswordData({...passwordData, oldPassword: e.target.value})} required />
                        </div>
                        <div>
                             <label>New Password</label>
                             <input type="password" value={passwordData.newPassword} onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})} required minLength="6" />
                        </div>
                    </div>
                    
                    <button type="submit" className="primary" style={{ marginTop: '1rem' }}>Update Password</button>
                </form>
            </div>
        </div>
    );
};

export default Profile;
