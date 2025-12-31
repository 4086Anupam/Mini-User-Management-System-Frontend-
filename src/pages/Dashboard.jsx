import { useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

const Dashboard = () => {
    const [users, setUsers] = useState([]);
    const [pagination, setPagination] = useState({});
    const [page, setPage] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [actionType, setActionType] = useState(''); // 'activate' or 'deactivate' or 'add'
    
    // Add Member State
    const [newMember, setNewMember] = useState({
        fullName: '',
        email: '',
        password: '',
        role: 'user'
    });

    const fetchUsers = async (pageNum = 1) => {
        try {
            const { data } = await api.get(`/admin/users?page=${pageNum}&limit=5`);
            setUsers(data.data);
            setPagination(data.pagination);
        } catch (error) {
            toast.error('Failed to fetch users');
        }
    };

    useEffect(() => {
        fetchUsers(page);
    }, [page]);

    const handleAction = (user, type) => {
        setSelectedUser(user);
        setActionType(type);
        setShowModal(true);
    };

    const handleAddMember = () => {
        setActionType('add');
        setShowModal(true);
    };

    const confirmAction = async () => {
        try {
            if (actionType === 'activate') {
                await api.patch(`/admin/users/${selectedUser._id}/activate`);
                toast.success('User activated');
            } else if (actionType === 'deactivate') {
                await api.patch(`/admin/users/${selectedUser._id}/deactivate`);
                toast.success('User deactivated');
            } else if (actionType === 'add') {
                 await api.post('/admin/users', newMember);
                 toast.success('Member added successfully');
                 setNewMember({ fullName: '', email: '', password: '', role: 'user' });
            }
            fetchUsers(page);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Action failed');
        } finally {
            setShowModal(false);
            setSelectedUser(null);
        }
    };

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h2>Team Members</h2>
                    <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Manage your team members and their account permissions here.</p>
                </div>
                <button className="primary" onClick={handleAddMember}>Add Member</button>
            </div>
            
            <div className="table-container">
            <table>
                <thead>
                    <tr>
                        <th>User</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Joined</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user._id}>
                            <td>
                                <div style={{ fontWeight: '500' }}>{user.fullName}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{user.email}</div>
                            </td>
                            <td>{user.role}</td>
                            <td>
                                <span className={`badge ${user.status === 'active' ? 'badge-active' : 'badge-inactive'}`}>
                                    {user.status}
                                </span>
                            </td>
                            <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                            <td>
                                {user.role !== 'admin' && (
                                    <>
                                        {user.status === 'active' ? (
                                            <button className="danger" onClick={() => handleAction(user, 'deactivate')} style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>Deactivate</button>
                                        ) : (
                                            <button className="success" onClick={() => handleAction(user, 'activate')} style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}>Activate</button>
                                        )}
                                    </>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            </div>

            <div className="pagination">
                <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</button>
                <span style={{ display: 'flex', alignItems: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Page {pagination.page} of {pagination.pages}</span>
                <button disabled={page === pagination.pages} onClick={() => setPage(p => p + 1)}>Next</button>
            </div>

            {showModal && (
                <div className="modal">
                    <div className="modal-content">
                        {actionType === 'add' ? (
                            <>
                                <h3>Add New Member</h3>
                                <div>
                                    <label>Full Name</label>
                                    <input 
                                        type="text" 
                                        value={newMember.fullName} 
                                        onChange={(e) => setNewMember({...newMember, fullName: e.target.value})} 
                                    />
                                    <label>Email</label>
                                    <input 
                                        type="email" 
                                        value={newMember.email} 
                                        onChange={(e) => setNewMember({...newMember, email: e.target.value})} 
                                    />
                                    <label>Password</label>
                                    <input 
                                        type="password" 
                                        value={newMember.password} 
                                        onChange={(e) => setNewMember({...newMember, password: e.target.value})} 
                                    />
                                    <label>Role</label>
                                    <select 
                                        style={{ width: '100%', padding: '0.625rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'var(--text-color)' }}
                                        value={newMember.role} 
                                        onChange={(e) => setNewMember({...newMember, role: e.target.value})}
                                    >
                                        <option value="user">User</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </div>
                                <div className="modal-actions">
                                    <button onClick={() => setShowModal(false)}>Cancel</button>
                                    <button className="primary" onClick={confirmAction}>Add Member</button>
                                </div>
                            </>
                        ) : (
                            <>
                                <h3>Confirm {actionType === 'activate' ? 'Activation' : 'Deactivation'}</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Are you sure you want to {actionType} <strong>{selectedUser?.fullName}</strong>?</p>
                                <div className="modal-actions">
                                    <button onClick={() => setShowModal(false)}>Cancel</button>
                                    <button className={actionType === 'activate' ? 'success' : 'danger'} onClick={confirmAction}>Confirm</button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
