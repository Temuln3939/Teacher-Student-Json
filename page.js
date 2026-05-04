"use client";
import { useState } from "react";
import data from "../utility/data.json";
import teachers from "../utility/teacher.json";

const fallbackImg = "data:image/webp;base64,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";

export default function Home() {
  const [query, setQuery] = useState("");

  const filtered = (arr) =>
    arr.filter((p) =>
      `${p.firstname ?? ""} ${p.lastname ?? ""} ${p.job} ${p.email}`
        .toLowerCase()
        .includes(query.toLowerCase())
    );

  const Card = ({ person, role }) => (
    <div className="border border-gray-200 rounded-xl m-4 p-4 shadow-sm bg-white hover:shadow-md transition">
      <span className={`text-white text-xs border p-1 rounded-lg ${role === "Student" ? "bg-green-600" : "bg-blue-800"}`}>
        {role}
      </span>

      <img
        src={person.image}
        alt={person.firstname}
        className="w-14 h-14 rounded-full object-cover mt-3 mb-2 border border-gray-200"
      />

      <h2 className="text-lg font-bold text-black">
        {person.firstname} {person.lastname ?? ""}
      </h2>

      <p className="text-black text-sm"><span className="font-semibold">Job:</span> {person.job}</p>
      <p className="text-black text-sm"><span className="font-semibold">Age:</span> {person.age}</p>
      <p className="text-black text-sm"><span className="font-semibold">Height:</span> {person.height} cm</p>
      <p className="text-black text-sm"><span className="font-semibold">Email:</span> {person.email}</p>

      <p className="font-semibold text-sm mt-2 text-black">Items:</p>
      <ul className="text-black text-sm space-y-1">
        {person.items.map((item) => (
          <li key={item.id}>
            {item.name}
            <img
              src={item.url ?? fallbackImg}
              alt={item.name}
              className="w-10 h-10 rounded mt-1 object-cover"
            />
          </li>
        ))}
      </ul>
    </div>
  );

  const Divider = ({ label, color }) => (
    <div className="flex items-center my-6 mx-4">
      <hr className={`flex-1 border-t-2 border-${color}-500`} />
      <span className={`mx-4 text-${color}-500 font-semibold`}>{label}</span>
      <hr className={`flex-1 border-t-2 border-${color}-500`} />
    </div>
  );

  return (
    <div className="p-6 bg-amber-50 min-h-screen">
      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full mb-6 p-3 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400 bg-white text-black"
      />

      <Divider label="Students" color="green" />
      <div className="grid grid-cols-6">
        {filtered(data).map((person) => (
          <Card key={person.id} person={person} role="Student" />
        ))}
      </div>
      {filtered(data).length === 0 && (
        <p className="text-center text-gray-400 font-semibold my-4">NOT FOUND</p>
      )}

      <Divider label="Teachers" color="pink" />
      <div className="grid grid-cols-6">
        {filtered(teachers).map((teacher) => (
          <Card key={teacher.id} person={teacher} role="Teacher" />
        ))}
      </div>
      {filtered(teachers).length === 0 && (
        <p className="text-center text-gray-400 font-semibold my-4">NOT FOUND</p>
      )}
    </div>
  );
}