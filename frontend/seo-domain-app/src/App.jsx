import React, { useState, useEffect } from 'react';
import UserRegistration from './components/UserRegistration';
import UserList from './components/UserList';
import UserEdit from './components/UserEdit';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('registration');
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_BASE_URL = 'http://localhost:5000/api';

  // Fetch all users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/users`);
      const data = await response.json();
      if (data.success) {
        setUsers(data.data);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  // Add new user to the list
  const addUser = (newUser) => {
    setUsers([newUser, ...users]);
  };

  // Update user in the list
  const updateUserInList = (updatedUser) => {
    setUsers(users.map(user => 
      user.id === updatedUser.id ? updatedUser : user
    ));
  };

  // Remove user from the list
  const removeUserFromList = (userId) => {
    setUsers(users.filter(user => user.id !== userId));
  };

  // Handle user edit
  const handleEditUser = (user) => {
    setEditingUser(user);
    setCurrentView('edit');
  };

  // Handle user delete
  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
          method: 'DELETE',
        });
        const data = await response.json();
        if (data.success) {
          removeUserFromList(userId);
          alert('User deleted successfully!');
        } else {
          alert('Failed to delete user');
        }
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Error deleting user');
      }
    }
  };

  // Load users when component mounts
  useEffect(() => {
    fetchUsers();
  }, []);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'registration':
        return (
          <UserRegistration 
            onUserRegistered={addUser}
            onViewUsers={() => setCurrentView('list')}
          />
        );
      case 'list':
        return (
          <UserList 
            users={users}
            onEditUser={handleEditUser}
            onDeleteUser={handleDeleteUser}
            onAddNew={() => setCurrentView('registration')}
            loading={loading}
            onRefresh={fetchUsers}
          />
        );
      case 'edit':
        return (
          <UserEdit 
            user={editingUser}
            onUserUpdated={updateUserInList}
            onCancel={() => {
              setEditingUser(null);
              setCurrentView('list');
            }}
          />
        );
      default:
        return <UserRegistration onUserRegistered={addUser} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        currentView={currentView}
        onViewChange={setCurrentView}
      />
      <main className="container mx-auto px-4 py-8">
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default App;
