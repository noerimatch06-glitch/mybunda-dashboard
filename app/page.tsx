"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    const login = localStorage.getItem("login");

    if (!login) {
      router.push("/login");
    }
  }, []);

  const users = [
    {
      id: 1,
      nama: "Budi",
      email: "budi@gmail.com",
    },
    {
      id: 2,
      nama: "Sinta",
      email: "sinta@gmail.com",
    },
    {
      id: 3,
      nama: "Andi",
      email: "andi@gmail.com",
    },
  ];

  return (
    <div>
      <h1>Data User</h1>

      <table
        border={1}
        cellPadding={10}
        style={{
          borderCollapse: "collapse",
          width: "100%",
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.nama}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
