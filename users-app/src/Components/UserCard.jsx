import { useState } from 'react';
import Modal from './Modal';

const UserCard = ({ users }) => {
    const [userStatus, setUserStatus] = useState(
        users.reduce((acc, user) => {
            acc[user.id] = true;
            return acc;
        }, {})
    );

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const toggleUserStatus = (userId) => {
        setUserStatus(prev => ({
            ...prev,
            [userId]: !prev[userId]
        }));
    };

    const openModal = (user) => {
        setSelectedUser(user);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedUser(null);
    };
    const getRandomColor = (name) => {
        const colors = ['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-yellow-500', 'bg-red-500', 'bg-orange-500',];
        const index = (name.length + name.charCodeAt(0)) % colors.length;
        return colors[index];
    };

    const getInitials = (name) => {
        const nameParts = name.split(' ');
        if (nameParts.length >= 2) {
            return (nameParts[0][0] + nameParts[1][0]).toUpperCase();
        }
        return name.substring(0, 2).toUpperCase();
    };

    return (
        <>
        <div className="flex flex-wrap justify-center gap-6">
            {users.map((user) => (
                <div
                    key={user.id}
                    className="flex w-full min-w-[280px] max-w-[320px] flex-col items-center rounded-xl bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
                >
                    <div
                        className={`mb-4 flex h-20 w-20 items-center justify-center rounded-full ${getRandomColor(user.name)} text-2xl font-bold text-white shadow-lg`}
                    >
                        {getInitials(user.name)}
                    </div>

                    <h3 className={`mb-2 text-center text-lg font-semibold ${userStatus[user.id] ? 'text-gray-900' : 'text-gray-400'}`}>
                        {user.name}
                    </h3>

                    <div className={`mb-3 rounded-full px-3 py-1 text-xs font-semibold ${userStatus[user.id]
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                        {userStatus[user.id] ? 'Active' : 'Inactive'}
                    </div>

                    <p className={`mb-1 text-center text-sm ${userStatus[user.id] ? 'text-gray-600' : 'text-gray-400'}`}>
                        {user.email}
                    </p>

                    <p className={`mb-4 text-center text-sm ${userStatus[user.id] ? 'text-gray-500' : 'text-gray-400'}`}>
                        {user.phone}
                    </p>


                    <div className="flex w-full items-center gap-3">
                        <button
                            onClick={() => toggleUserStatus(user.id)}
                            className={`relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer items-center rounded-full border-2 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${userStatus[user.id]
                                ? 'border-green-500 bg-green-500'
                                : 'border-gray-300 bg-gray-200'
                                }`}
                            aria-label={userStatus[user.id] ? 'Active' : 'Inactive'}
                        >
                            <span
                                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${userStatus[user.id] ? 'translate-x-6' : 'translate-x-0.5'}`}
                            />
                        </button>

                        <button onClick={() => openModal(user)}
                            className="flex-1 rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-600 cursor-pointer"
                        >
                            View Details
                        </button>
                    </div>
                </div>
            ))}
        </div>
        <Modal isOpen={isModalOpen} onClose={closeModal} user={selectedUser} isActive={selectedUser ? userStatus[selectedUser.id] : true} />
        </>
    );
};

export default UserCard;
