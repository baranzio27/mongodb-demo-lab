"use client";

import { useEffect, useState } from "react";

type Order = {
  product: string;
  amount: number;
  status: string;
};

type SupportTicket = {
  issue: string;
  status: string;
};

type Activity = {
  type: string;
  date: string;
};

type Customer = {
  name: string;
  email: string;
  company: string;
  orders: Order[];
  supportTickets: SupportTicket[];
  activity: Activity[];
};

export default function Customer360() {

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
fetch("/api/customers")
  .then(async (res) => {
    if (!res.ok) {
      const text = await res.text();
      console.error("API Error:", text);
      return [];
    }
    return res.json();
  })
  .then(data => setCustomers(data))
  .catch(err => console.error(err));
  }, []);

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(search.toLowerCase()) ||
    customer.company.toLowerCase().includes(search.toLowerCase())
  );

  const customer = filteredCustomers[selectedIndex];

  if (!customer) {
    return (
      <div className="p-10">
        Loading customers...
      </div>
    );
  }

  return (
    <main className="p-10 bg-gray-50 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">
        Customer 360 Demo
      </h1>

      {/* Add Customer Button */}

      <div className="mb-6">
        <button
          className="bg-black text-white px-4 py-2 rounded"
          onClick={() => setShowForm(!showForm)}
        >
          Add Customer
        </button>
      </div>


      {/* Add Customer Form */}

      {showForm && (

        <div className="bg-white p-6 rounded-lg shadow mb-6">

          <h2 className="text-xl font-semibold mb-4">
            Add Customer
          </h2>

          <input
            placeholder="Name"
            className="border p-2 rounded w-full mb-2"
            id="name"
          />

          <input
            placeholder="Email"
            className="border p-2 rounded w-full mb-2"
            id="email"
          />

          <input
            placeholder="Company"
            className="border p-2 rounded w-full mb-2"
            id="company"
          />

          <button
            className="bg-blue-600 text-white px-4 py-2 rounded"
            onClick={async () => {

              const newCustomer = {
                name: (document.getElementById("name") as HTMLInputElement).value,
                email: (document.getElementById("email") as HTMLInputElement).value,
                company: (document.getElementById("company") as HTMLInputElement).value,
                orders: [],
                supportTickets: [],
                activity: []
              };

              await fetch("/api/customers", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json"
                },
                body: JSON.stringify(newCustomer)
              });

              location.reload();

            }}
          >
            Save Customer
          </button>

        </div>

      )}


      {/* Search */}

      <div className="mb-4">

        <label className="block mb-2 font-semibold">
          Search Customer
        </label>

        <input
          type="text"
          placeholder="Search by name or company..."
          className="border p-2 rounded w-full"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setSelectedIndex(0);
          }}
        />

      </div>


      {/* Customer Selector */}

      <div className="mb-6">

        <label className="block mb-2 font-semibold">
          Select Customer
        </label>

        <select
          className="border p-2 rounded"
          onChange={(e) => setSelectedIndex(Number(e.target.value))}
        >
          {filteredCustomers.map((c, index) => (
            <option key={index} value={index}>
              {c.name} — {c.company}
            </option>
          ))}
        </select>

      </div>


      {/* Customer Profile */}

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-2">
          Customer Profile
        </h2>

        <p>Name: {customer.name}</p>
        <p>Email: {customer.email}</p>
        <p>Company: {customer.company}</p>
      </div>


      {/* Orders */}

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-2">
          Orders
        </h2>

        {customer.orders.map((order, index) => (
          <div key={index} className="border-b py-2">
            <p className="font-medium">{order.product}</p>
            <p>RM {order.amount}</p>
            <p>Status: {order.status}</p>
          </div>
        ))}

      </div>


      {/* Support Tickets */}

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-2">
          Support Tickets
        </h2>

        {customer.supportTickets.map((ticket, index) => (
          <div key={index} className="border-b py-2">
            <p className="font-medium">{ticket.issue}</p>
            <p>Status: {ticket.status}</p>
          </div>
        ))}

      </div>


      {/* Activity */}

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-2">
          Activity
        </h2>

        {customer.activity.map((act, index) => (
          <div key={index} className="border-b py-2">
            <p className="font-medium">{act.type}</p>
            <p>{act.date}</p>
          </div>
        ))}

      </div>

    </main>
  );
}