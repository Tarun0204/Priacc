import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import UserCard from "./UserCard";

const API_URL = "https://jsonplaceholder.typicode.com/users";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Failed to fetch users");
        const data = await response.json();
        setUsers(data);
        setFilteredUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);

    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.phone.toLowerCase().includes(query)
    );
    setFilteredUsers(filtered);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-xl text-gray-500">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-xl text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-screen max-w-[1400px] p-6 md:p-8">
      <h1 className="mb-8 text-2xl md:text-3xl font-bold text-[#4285f4] text-center md:text-left">
        User Management Dashboard
      </h1>

      <div className="relative mb-4 w-full">
        <FiSearch
          size={22}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder="Search by username or email"
          value={searchQuery}
          onChange={handleSearch}
          className="h-12 w-full rounded-lg border border-gray-300 bg-white pl-14 pr-4 text-sm text-gray-700 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <UserCard users={filteredUsers} />

      {filteredUsers.length === 0 && (
        <div className="py-12 text-center text-gray-500">
          No users found matching your search.
        </div>
      )}
    </div>
  );
};

export default Users;
