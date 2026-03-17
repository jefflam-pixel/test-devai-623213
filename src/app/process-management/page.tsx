"use client";

import React from "react";
import { useState } from "react";

const mockData = [
  { id: "PROC-001", name: "DevAI Testing Integration Process", category: "Testing", status: "Active", priority: "P2", owner: "Sarah Chen", lastUpdated: "2024-03-15", completionRate: 85 },
  { id: "PROC-002", name: "Requirements Documentation Workflow", category: "Documentation", status: "In Review", priority: "P2", owner: "Mike Rodriguez", lastUpdated: "2024-03-14", completionRate: 72 },
  { id: "PROC-003", name: "AI Custody Management Framework", category: "Custody", status: "Draft", priority: "P3", owner: "Alex Thompson", lastUpdated: "2024-03-13", completionRate: 45 },
  { id: "PROC-004", name: "System Integration Validation Process", category: "Testing", status: "Active", priority: "P1", owner: "Jennifer Liu", lastUpdated: "2024-03-16", completionRate: 91 },
  { id: "PROC-005", name: "Business Requirements Gathering SOP", category: "Documentation", status: "Active", priority: "P2", owner: "David Park", lastUpdated: "2024-03-12", completionRate: 78 },
  { id: "PROC-006", name: "Data Governance for AI Systems", category: "Custody", status: "Pending Review", priority: "P3", owner: "Maria Garcia", lastUpdated: "2024-03-11", completionRate: 63 },
  { id: "PROC-007", name: "Automated Testing Pipeline Setup", category: "Testing", status: "Active", priority: "P1", owner: "Tom Wilson", lastUpdated: "2024-03-16", completionRate: 94 },
  { id: "PROC-008", name: "Compliance Documentation Standards", category: "Documentation", status: "Under Review", priority: "P2", owner: "Lisa Chang", lastUpdated: "2024-03-10", completionRate: 56 }
];

export default function ProcessManagementPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [data] = useState(mockData);
  
  const filtered = data.filter(item => 
    item.name.toLowerCase().includes(search.toLowerCase()) &&
    (filter === "All" || item.category === filter)
  );

  const getStatusColor = (status) => {
    switch (status) {
      case "Active": return "bg-green-100 text-green-800";
      case "In Review": case "Under Review": case "Pending Review": return "bg-yellow-100 text-yellow-800";
      case "Draft": return "bg-gray-100 text-gray-800";
      default: return "bg-blue-100 text-blue-800";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "P1": return "bg-red-100 text-red-800";
      case "P2": return "bg-yellow-100 text-yellow-800";
      case "P3": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Process Management</h1>
            <p className="text-gray-600 mt-2">Operational processes for testing, documentation, and custody management of AI systems</p>
          </div>
          <div className="flex gap-3">
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 font-medium">
              📊 Export
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium">
              + Add New Process
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Processes</p>
                <p className="text-3xl font-bold text-gray-900">📋 {data.length}</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Across all categories</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Processes</p>
                <p className="text-3xl font-bold text-green-600">✅ {data.filter(d => d.status === 'Active').length}</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Currently operational</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Completion</p>
                <p className="text-3xl font-bold text-blue-600">📈 {Math.round(data.reduce((acc, d) => acc + d.completionRate, 0) / data.length)}%</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Process maturity</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Review</p>
                <p className="text-3xl font-bold text-yellow-600">⚠️ {data.filter(d => d.status.includes('Review')).length}</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">Awaiting approval</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search processes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="All">All Categories</option>
              <option value="Testing">Testing</option>
              <option value="Documentation">Documentation</option>
              <option value="Custody">Custody</option>
            </select>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
              🔄 Sort
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left p-4 font-semibold text-gray-900">Process ID</th>
                  <th className="text-left p-4 font-semibold text-gray-900">Name</th>
                  <th className="text-left p-4 font-semibold text-gray-900">Category</th>
                  <th className="text-left p-4 font-semibold text-gray-900">Status</th>
                  <th className="text-left p-4 font-semibold text-gray-900">Priority</th>
                  <th className="text-left p-4 font-semibold text-gray-900">Owner</th>
                  <th className="text-left p-4 font-semibold text-gray-900">Completion</th>
                  <th className="text-left p-4 font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="p-4 font-mono text-sm text-blue-600">{item.id}</td>
                    <td className="p-4 font-medium text-gray-900">{item.name}</td>
                    <td className="p-4 text-gray-600">{item.category}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(item.priority)}`}>
                        {item.priority}
                      </span>
                    </td>
                    <td className="p-4 text-gray-600">{item.owner}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${item.completionRate}%` }}></div>
                        </div>
                        <span className="text-sm text-gray-600">{item.completionRate}%</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                          View
                        </button>
                        <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">
                          Edit
                        </button>
                        <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}