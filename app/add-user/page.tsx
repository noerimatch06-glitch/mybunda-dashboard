"use client";

import { useState } from "react";

export default function AddUserPage() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");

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

    alert("User berhasil ditambahkan");

    setNama("");
    setEmail("");
  }

  return (
    <div>
      <h1>Tambah User</h1>

      <input
        type="text"
        placeholder="Nama"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
      />

      <br />
      <br />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <button onClick={tambahUser}>Tambah</button>
    </div>
  );
}
