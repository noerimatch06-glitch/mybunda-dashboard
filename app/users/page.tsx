"use client";

import { useEffect, useState } from "react";

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);

  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");

  async function getUsers() {
    const res = await fetch("/api/users");
    const data = await res.json();

    setUsers(data);
  }

  useEffect(() => {
    getUsers();
  }, []);

  async function tambahUser() {
    await fetch("/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nama,
        email,
      }),
    });

    setNama("");
    setEmail("");

    getUsers();
  }

  async function deleteUser(id: number) {
    await fetch(`/api/users/${id}`, {
      method: "DELETE",
    });

    getUsers();
  }

  async function editUser(id: number) {
    const namaBaru = prompt("Nama baru");
    const emailBaru = prompt("Email baru");

    await fetch(`/api/users/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nama: namaBaru,
        email: emailBaru,
      }),
    });

    getUsers();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-5">Daftar User</h1>

      <input
        type="text"
        placeholder="Nama"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
        className="border p-2 rounded mr-2"
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 rounded mr-2"
      />

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={tambahUser}
      >
        Add User
      </button>

      <table className="w-full border-collapse bg-white shadow rounded-lg overflow-hidden mt-5">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-3 text-left">ID</th>
            <th className="p-3 text-left">Nama</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="p-3 border-t">{user.id}</td>

              <td className="p-3 border-t">{user.nama}</td>

              <td className="p-3 border-t">{user.email}</td>

              <td className="p-3 border-t">
                <button
                  className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                  onClick={() => editUser(user.id)}
                >
                  Edit
                </button>

                <button
                  className="bg-red-500 text-white px-3 py-1 rounded"
                  onClick={() => deleteUser(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
