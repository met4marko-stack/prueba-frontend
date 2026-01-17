const UserFilter = ({ users, selectedUserId, setSelectedUserId }) => {
  return (
    <div className="mb-6">
      <label htmlFor="user-select" className="block text-sm font-medium text-gray-700 mb-2">
        Filtrar por Usuario
      </label>
      <select
        id="user-select"
        className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md border"
        value={selectedUserId}
        onChange={(e) => setSelectedUserId(e.target.value)}
      >
        <option value="">Todos los usuarios</option>
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default UserFilter;