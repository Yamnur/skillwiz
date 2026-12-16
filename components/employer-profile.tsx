"use client";

import { useState } from "react";
import { Edit } from "lucide-react";
import Image from "next/image";

export default function EmployerProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("Robert Jane");
  const [company, setCompany] = useState("Amazon");
  const [department, setDepartment] = useState("Human Resource");
  const [contact, setContact] = useState("6380101407");

  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-white/10 rounded-lg p-6">
        <div className="w-40 h-40 rounded-full overflow-hidden bg-gradient-to-b from-gray-300 to-gray-400 flex-shrink-0">
          <Image
            src="/images/placeholder-user.jpg"
            alt="Profile"
            width={160}
            height={160}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h1 className="text-4xl font-bold mb-2">{name}</h1>
            <button
              type="button"
              aria-label={isEditing ? "Cancel profile editing" : "Edit profile"}
              onClick={() => setIsEditing((editing) => !editing)}
              className="text-white hover:text-blue-200"
            >
              <Edit className="w-6 h-6" />
            </button>
          </div>

          <h2 className="text-2xl mb-4">{company}</h2>

          {isEditing ? (
            <form
              className="space-y-3"
              onSubmit={(event) => {
                event.preventDefault();
                setIsEditing(false);
              }}
            >
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-label="Name"
                className="w-full rounded bg-white/10 px-3 py-2 text-white"
              />
              <input
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                aria-label="Company"
                className="w-full rounded bg-white/10 px-3 py-2 text-white"
              />
              <input
                value={department}
                onChange={(event) => setDepartment(event.target.value)}
                aria-label="Department"
                className="w-full rounded bg-white/10 px-3 py-2 text-white"
              />
              <input
                value={contact}
                onChange={(event) => setContact(event.target.value)}
                aria-label="Contact number"
                className="w-full rounded bg-white/10 px-3 py-2 text-white"
              />
              <button
                type="submit"
                className="rounded bg-[#00bcd4] px-4 py-2 font-medium text-white"
              >
                Save
              </button>
            </form>
          ) : (
            <div className="space-y-2">
              <p className="text-lg">
                <span className="font-medium">Department : </span>
                {department}
              </p>
              <p className="text-lg">
                <span className="font-medium">Contact No : </span>
                {contact}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
