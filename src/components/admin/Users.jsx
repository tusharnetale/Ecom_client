import { useEffect, useState } from "react";
import API from "../../services/api";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get("/admin/users").then((res) => {
      setUsers(res.data.users);
    });
  }, []);

  return (
   <div className="p-6">
    {/* Header */}
    <div className="mb-6">
      <h2 className="text-2xl font-semibold text-gray-800">
        Users
      </h2>
      <p className="text-sm text-gray-500">
        Manage registered users
      </p>
    </div>

    {/* Table */}
    <div className="bg-white border rounded-lg overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">
              Name
            </th>

            <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">
              Email
            </th>

            <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">
              Role
            </th>

            <th className="px-6 py-3 text-left text-sm font-medium text-gray-600">
              Joined
            </th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr
              key={u._id}
              className="border-t hover:bg-gray-50 transition"
            >
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-semibold">
                    {u.name?.charAt(0).toUpperCase()}
                  </div>

                  <span className="font-medium text-gray-800">
                    {u.name}
                  </span>
                </div>
              </td>

              <td className="px-6 py-4 text-gray-600">
                {u.email}
              </td>

              <td className="px-6 py-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    u.role === "admin"
                      ? "bg-red-100 text-red-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {u.role || "User"}
                </span>
              </td>

              <td className="px-6 py-4 text-gray-500">
                {new Date(u.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {users.length === 0 && (
        <div className="p-8 text-center text-gray-500">
          No Users Found
        </div>
      )}
    </div>
  </div>
  );
};

export default Users;