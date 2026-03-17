"use client";

import React from "react";
import { useState } from "react";

const mockData = [
  { id: "SYS-001", component: "DevAI Core Engine", type: "Processing", architecture: "Microservices", status: "Active", version: "v2.1.4", lastUpdated: "2024-01-15", priority: "P1" },
  { id: "SYS-002", component: "AI Model Registry", type: "Storage", architecture: "Cloud Native", status: "Active", version: "v1.8.2", lastUpdated: "2024-01-14", priority: "P2" },
  { id: "SYS-003", component: "Custody Management API", type: "Integration", architecture: "REST API", status: "Pending", version: "v1.0.1", lastUpdated: "2024-01-13", priority: "P1" },
  { id: "SYS-004", component: "Data Pipeline Processor", type: "Processing", architecture: "Stream Processing", status: "Active", version: "v3.2.1", lastUpdated: "2024-01-12", priority: "P2" },
  { id: "SYS-005", component: "Legacy System Bridge", type: "Integration", architecture: "Monolithic", status: "Critical", version: "v0.9.8", lastUpdated: "2024-01-10", priority: "P1" },
  { id: "SYS-006", component: "Security Gateway", type: "Security", architecture: "Edge Computing", status: "Active", version: "v2.5.3", lastUpdated: "2024-01-11", priority: "P1" },
  { id: "SYS-007", component: "Analytics Dashboard", type: "Visualization", architecture: "SPA", status: "Pending", version: "v1.4.7", lastUpdated: "2024-01-09", priority: "P3" },
  { id: "SYS-008", component: "Backup & Recovery", type: "Storage", architecture: "Distributed", status: "Active", version: "v2.0.5", lastUpdated: "2024-01-08", priority: "P2" }
];

export default function SystemArchitecturePage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [data] = useState(mockData);
  
  const filtered = data.filter(item => {
    const matchesSearch = item.component.toLowerCase().includes(search.toLowerCase()) || 
                         item.type.toLowerCase().includes(search.toLowerCase()) ||
                         item.architecture.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || item.status.toLowerCase() === filter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">System Architecture</h1>
          <p className="text-gray-500 mt-1">Technical system requirements for DevAI components and existing system integration</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium">
            📋 Export Documentation
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium">
            ➕ Add Component
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-500 mb-2">Total Components</p>
          <p className="text-3xl font-bold text-gray-900">🏗️ {data.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-500 mb-2">Active Systems</p>
          <p className="text-3xl font-bold text-green-600">✅ {data.filter(d => d.status === 'Active').length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-500 mb-2">Architecture Types</p>
          <p className="text-3xl font-bold text-blue-600">📊 {new Set(data.map(d => d.architecture)).size}</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <p className="text-sm text-gray-500 mb-2">Critical Issues</p>
          <p className="text-3xl font-bold text-red-600">⚠️ {data.filter(d => d.status === 'Critical').length}</p>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input 
              type="text"
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
              placeholder="Search components, types, or architectures..." 
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
            />
          </div>
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="critical">Critical</option>
          </select>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left p-4 font-semibold text-gray-700">Component ID</th>
                <th className="text-left p-4 font-semibold text-gray-700">Component Name</th>
                <th className="text-left p-4 font-semibold text-gray-700">Type</th>
                <th className="text-left p-4 font-semibold text-gray-700">Architecture</th>
                <th className="text-left p-4 font-semibold text-gray-700">Status</th>
                <th className="text-left p-4 font-semibold text-gray-700">Version</th>
                <th className="text-left p-4 font-semibold text-gray-700">Priority</th>
                <th className="text-left p-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-4 font-mono text-sm text-blue-600">{item.id}</td>
                  <td className="p-4 font-medium text-gray-900">{item.component}</td>
                  <td className="p-4 text-gray-600">{item.type}</td>
                  <td className="p-4 text-gray-600">{item.architecture}</td>
                  <td className="p-4">
                    <span className={"px-3 py-1 rounded-full text-xs font-medium " + 
                      (item.status === "Active" ? "bg-green-100 text-green-800" : 
                       item.status === "Pending" ? "bg-yellow-100 text-yellow-800" : 
                       "bg-red-100 text-red-800")
                    }>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-gray-600 font-mono text-sm">{item.version}</td>
                  <td className="p-4">
                    <span className={"px-2 py-1 rounded text-xs font-medium " + 
                      (item.priority === "P1" ? "bg-red-100 text-red-700" : 
                       item.priority === "P2" ? "bg-yellow-100 text-yellow-700" : 
                       "bg-blue-100 text-blue-700")
                    }>
                      {item.priority}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium px-2 py-1 rounded hover:bg-blue-50">
                        View
                      </button>
                      <button className="text-gray-600 hover:text-gray-800 text-sm font-medium px-2 py-1 rounded hover:bg-gray-50">
                        Edit
                      </button>
                      <button className="text-red-600 hover:text-red-800 text-sm font-medium px-2 py-1 rounded hover:bg-red-50">
                        Archive
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filtered.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p>No system components found matching your criteria.</p>
          </div>
        )}
      </div>
    </main>
  );
}