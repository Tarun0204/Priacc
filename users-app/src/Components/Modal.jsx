import { useEffect } from 'react';
import { IoClose } from 'react-icons/io5';

const Modal = ({ isOpen, onClose, user, isActive }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen || !user) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
                <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-4">
                    <h2 className="text-2xl font-bold text-gray-900">User Details</h2>
                    <button
                        onClick={onClose}
                        className="rounded-full p-2 text-red-400 transition-colors hover:bg-gray-100 hover:text-red-600 cursor-pointer"
                        aria-label="Close modal"
                    >
                        <IoClose size={24} />
                    </button>
                </div>

                <div className="p-6">
                    <div className="mb-6">
                        <h3 className="mb-4 text-lg font-semibold text-[#4285f4]">Personal Information</h3>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <p className="text-xs font-medium text-gray-500">Full Name</p>
                                <p className="mt-1 text-sm font-medium text-gray-900">{user.name}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500">Username</p>
                                <p className="mt-1 text-sm font-medium text-gray-900">{user.username}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500">Status</p>
                                <div className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${isActive
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-red-100 text-red-700'
                                    }`}>
                                    {isActive ? 'Active' : 'Inactive'}
                                </div>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500">Email</p>
                                <p className="mt-1 text-sm font-medium text-blue-600">{user.email}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500">Phone</p>
                                <p className="mt-1 text-sm font-medium text-gray-900">{user.phone}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500">Website</p>
                                <p className="mt-1 text-sm font-medium text-blue-600">{user.website}</p>
                            </div>
                        </div>
                    </div>

                    <div className="mb-6">
                        <h3 className="mb-4 text-lg font-semibold text-[#4285f4]">Address</h3>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <p className="text-xs font-medium text-gray-500">Street</p>
                                <p className="mt-1 text-sm font-medium text-gray-900">{user.address.street}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500">Suite</p>
                                <p className="mt-1 text-sm font-medium text-gray-900">{user.address.suite}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500">City</p>
                                <p className="mt-1 text-sm font-medium text-gray-900">{user.address.city}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500">Zipcode</p>
                                <p className="mt-1 text-sm font-medium text-gray-900">{user.address.zipcode}</p>
                            </div>
                        </div>
                    </div>

                    <div className="mb-6">
                        <h3 className="mb-4 text-lg font-semibold text-[#4285f4]">Company</h3>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <p className="text-xs font-medium text-gray-500">Company Name</p>
                                <p className="mt-1 text-sm font-medium text-gray-900">{user.company.name}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-500">Catch Phrase</p>
                                <p className="mt-1 text-sm font-medium text-gray-900">{user.company.catchPhrase}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Modal;
