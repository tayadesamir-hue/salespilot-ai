
"use client";

import { useState } from "react";

type Lead = {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  source: string;
  status: string;
};

const initialLeads: Lead[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    company: "Tech Solutions",
    email: "rahul@example.com",
    phone: "+91 9876543210",
    source: "Website",
    status: "New",
  },
  {
    id: 2,
    name: "Priya Mehta",
    company: "Global Systems",
    email: "priya@example.com",
    phone: "+91 9876543211",
    source: "Referral",
    status: "Contacted",
  },
  {
    id: 3,
    name: "Amit Patel",
    company: "Digital Works",
    email: "amit@example.com",
    phone: "+91 9876543212",
    source: "LinkedIn",
    status: "Qualified",
  },
];

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [source, setSource] = useState("Website");

  const filteredLeads = leads.filter((lead) =>
    `${lead.name} ${lead.company} ${lead.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function addLead(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newLead: Lead = {
      id: Date.now(),
      name,
      company,
      email,
      phone,
      source,
      status: "New",
    };

    setLeads((current) => [newLead, ...current]);
    setName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setSource("Website");
    setShowForm(false);
  }

  function updateStatus(id: number, status: string) {
    setLeads((current) =>
      current.map((lead) =>
        lead.id === id ? { ...lead, status } : lead
      )
    );
  }

  function deleteLead(id: number) {
    setLeads((current) => current.filter((lead) => lead.id !== id));
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Leads</h1>
            <p className="mt-2 text-slate-500">
              Manage and track your potential customers.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            + Add New Lead
          </button>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Total Leads</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {leads.length}
            </h2>
          </div>
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">New Leads</p>
            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              {leads.filter((lead) => lead.status === "New").length}
            </h2>
          </div>
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Qualified Leads</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {leads.filter((lead) => lead.status === "Qualified").length}
            </h2>
          </div>
        </div>

        {showForm && (
          <form
            onSubmit={addLead}
            className="mb-6 grid grid-cols-1 gap-4 rounded-xl border bg-white p-6 md:grid-cols-2"
          >
            <h2 className="text-xl font-bold text-slate-900 md:col-span-2">
              Add New Lead
            </h2>

            <input
              required
              placeholder="Full Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="rounded-lg border p-3"
            />
            <input
              required
              placeholder="Company"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              className="rounded-lg border p-3"
            />
            <input
              required
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="rounded-lg border p-3"
            />
            <input
              placeholder="Phone Number"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className="rounded-lg border p-3"
            />

            <select
              value={source}
              onChange={(event) => setSource(event.target.value)}
              className="rounded-lg border p-3"
            >
              <option>Website</option>
              <option>Referral</option>
              <option>LinkedIn</option>
              <option>Advertisement</option>
              <option>Other</option>
            </select>

            <div className="flex gap-3">
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white"
              >
                Save Lead
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg border px-5 py-3"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="overflow-hidden rounded-xl border bg-white">
          <div className="border-b p-5">
            <input
              placeholder="Search by name, company or email..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full max-w-md rounded-lg border p-3 outline-none focus:border-blue-500"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="p-4">Lead Name</th>
                  <th className="p-4">Company</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Source</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="border-t">
                    <td className="p-4 font-semibold text-slate-900">
                      {lead.name}
                    </td>
                    <td className="p-4">{lead.company}</td>
                    <td className="p-4">{lead.email}</td>
                    <td className="p-4">{lead.source}</td>
                    <td className="p-4">
                      <select
                        value={lead.status}
                        onChange={(event) =>
                          updateStatus(lead.id, event.target.value)
                        }
                        className="rounded-md border p-2"
                      >
                        <option>New</option>
                        <option>Contacted</option>
                        <option>Qualified</option>
                        <option>Lost</option>
                      </select>
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => deleteLead(lead.id)}
                        className="font-medium text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredLeads.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-500">
                      No leads found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
