'use client'
import "tailwindcss/tailwind.css";
import Swal from "sweetalert2";
import { FaEdit, FaMinusSquare } from "react-icons/fa";
import useUsers from "@/Components/Hook/useUsers";
import Image from "next/image";
import useAxiosPublic from "@/Components/Hook/useAxiosPublic";
import { AuthContext } from "@/Components/AuthProvider";
import { useContext } from "react";

const AllUsers = () => {
  const { user } = useContext(AuthContext);
  const [users,refetch]=useUsers()
  const AxiosPublic = useAxiosPublic();

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this user!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete user",
    }).then((result) => {
      if (result.isConfirmed) {
        AxiosPublic.delete(`/users/${id}`).then((res) => {
          if (res.data.deletedCount > 0) {
            Swal.fire({
              title: "Deleted!",
              text: "The user has been deleted.",
              icon: "success",
            });
            refetch(); // Refetch users after deletion
          }
        });
      }
    });
  };

  const handleRoleChange = (id, newRole) => {
    AxiosPublic.put(`/users/role/${id}`, { role: newRole })
      .then((res) => {
        if (res.data.modifiedCount > 0) {
          refetch(); // Refetch users after role update
        }
      })
      .catch((error) => {
        console.error("Error updating role:", error);
        Swal.fire({
          title: "Error!",
          text: "There was an issue updating the role.",
          icon: "error",
        });
      });
  };


    const handleUpdate = (e, id) => {
      e.preventDefault();
      const name = e.target.name.value;
      const contactNumber = e.target.contactNumber.value;
      const body = { name,contactNumber };

      AxiosPublic.patch(`/users/2/${id}`,
        body
      )
        .then((res) => {
          refetch();
          document.getElementById(`my_modal_${id}`).close();
        })
    };

  return (
    <div className=" ">

<div className="overflow-x-auto p-4 bg-gray-50 rounded-lg shadow-md">
  <table className="min-w-full border-collapse bg-white rounded-lg overflow-hidden">
    <thead className="bg-blue-600 text-white sticky top-0">
      <tr>
        <th className="px-4 py-3 text-left">#</th>
        <th className="px-4 py-3 text-left">{users.length} Users</th>
        <th className="px-4 py-3 text-left">Mobile</th>
        <th className="px-4 py-3 text-left">Email</th>
        <th className="px-4 py-3 text-left">Role</th>
      </tr>
    </thead>
    <tbody className="text-gray-700">
      {users.map((user, index) => (
        <tr key={user._id} className="border-t hover:bg-gray-100 transition-all">
          {/* Actions */}
          <td className="px-4 py-3">
            <div className="flex gap-2 items-center">
              <button
                onClick={() => handleDelete(user._id)}
                className="text-red-600 hover:bg-red-100 p-1 rounded"
                title="Delete"
              >
                <FaMinusSquare size={18} />
              </button>
              <button
                className="text-blue-600 hover:bg-blue-100 p-1 rounded"
                onClick={() =>
                  document.getElementById(`my_modal_${user._id}`).showModal()
                }
                title="Edit"
              >
                <FaEdit size={18} />
              </button>
            </div>

            {/* Modal */}
            <dialog id={`my_modal_${user._id}`} className="modal">
              <div className="modal-box bg-white rounded-lg p-6">
                <form
                  onSubmit={(e) => handleUpdate(e, user._id)}
                  className="space-y-4"
                >
                  <h2 className="text-lg font-bold text-gray-800">Edit User</h2>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Name</label>
                    <input
                      name="name"
                      required
                      defaultValue={user?.name}
                      className="w-full border border-gray-300 p-2 rounded bg-white text-black"
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Contact Number</label>
                    <input
                      name="contactNumber"
                      defaultValue={user?.contactNumber}
                      type="number"
                      placeholder="01..."
                      className="w-full border border-gray-300 p-2 rounded bg-white text-black"
                    />
                  </div>
                  <div className="flex justify-between pt-4 gap-3">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Update
                    </button>
                    <form method="dialog">
                      <button className="px-4 py-2 border border-gray-400 rounded hover:bg-gray-100">
                        Cancel
                      </button>
                    </form>
                  </div>
                </form>
              </div>
            </dialog>
          </td>

          {/* Name + Image */}
          <td className="px-4 py-3 flex items-center gap-3">
            <Image
              className="h-10 w-10 rounded-full object-cover"
              src={user.photo}
              alt={user.name}
              width={40}
              height={40}
            />
            <span className="font-semibold">{user.name}</span>
          </td>

          {/* Mobile */}
          <td className="px-4 py-3">{user.contactNumber}</td>

          {/* Email */}
          <td className="px-4 py-3">{user.email}</td>

          {/* Role Select */}
          <td className="px-4 py-3">
            <select
              value={user.role}
              onChange={(e) => handleRoleChange(user._id, e.target.value)}
              className="border border-gray-300 p-2 rounded bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </select>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

       
    </div>
  );
};

export default AllUsers;
