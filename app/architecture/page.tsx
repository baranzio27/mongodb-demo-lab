"use client";

import { useState } from "react";

export default function ArchitecturePage() {

  const [industry, setIndustry] = useState("Retail");
  const [scale, setScale] = useState("Startup");
  const [useCase, setUseCase] = useState("Customer 360");

  const generateArchitecture = () => {

    return {
      database: "MongoDB Atlas",
      backend: "Node.js / Microservices",
      frontend: "React / Next.js",
      scaling: scale === "Enterprise"
        ? "Sharding + Replica Sets"
        : "Replica Sets",
      deployment: scale === "Enterprise"
        ? "Multi-Region Deployment"
        : "Single Region"
    };

  };

  const architecture = generateArchitecture();

  return (

    <main className="p-10 bg-gray-50 min-h-screen">

      <h1 className="text-3xl font-bold mb-2">
        Architecture Generator
      </h1>

      <p className="text-gray-600 mb-8">
        Generate MongoDB Solution Architecture
      </p>


      {/* Controls */}

      <div className="bg-white p-6 rounded-lg shadow mb-8">

        <div className="grid grid-cols-3 gap-6">


          {/* Industry */}

          <div>

            <label className="block mb-2 font-semibold">
              Industry
            </label>

            <select
              className="border p-2 rounded w-full"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
            >
              <option>Retail</option>
              <option>Banking</option>
              <option>Healthcare</option>
              <option>FinTech</option>
            </select>

          </div>


          {/* Scale */}

          <div>

            <label className="block mb-2 font-semibold">
              Scale
            </label>

            <select
              className="border p-2 rounded w-full"
              value={scale}
              onChange={(e) => setScale(e.target.value)}
            >
              <option>Startup</option>
              <option>Mid-Market</option>
              <option>Enterprise</option>
            </select>

          </div>


          {/* Use Case */}

          <div>

            <label className="block mb-2 font-semibold">
              Use Case
            </label>

            <select
              className="border p-2 rounded w-full"
              value={useCase}
              onChange={(e) => setUseCase(e.target.value)}
            >
              <option>Customer 360</option>
              <option>Analytics</option>
              <option>IoT</option>
              <option>Personalization</option>
            </select>

          </div>


        </div>

      </div>


      {/* Architecture Output */}

      <div className="bg-white p-6 rounded-lg shadow">

        <h2 className="text-xl font-semibold mb-6">
          Recommended Architecture
        </h2>

        <div className="grid grid-cols-2 gap-6">

          <div className="border p-4 rounded">
            <h3 className="font-semibold">Frontend</h3>
            <p>{architecture.frontend}</p>
          </div>

          <div className="border p-4 rounded">
            <h3 className="font-semibold">Backend</h3>
            <p>{architecture.backend}</p>
          </div>

          <div className="border p-4 rounded">
            <h3 className="font-semibold">Database</h3>
            <p>{architecture.database}</p>
          </div>

          <div className="border p-4 rounded">
            <h3 className="font-semibold">Scaling Strategy</h3>
            <p>{architecture.scaling}</p>
          </div>

          <div className="border p-4 rounded">
            <h3 className="font-semibold">Deployment</h3>
            <p>{architecture.deployment}</p>
          </div>

          <div className="border p-4 rounded">
            <h3 className="font-semibold">Use Case</h3>
            <p>{industry} — {useCase}</p>
          </div>

        </div>

      </div>

    </main>

  );
}