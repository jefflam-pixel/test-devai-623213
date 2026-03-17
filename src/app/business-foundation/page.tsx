"use client";

import React from "react";
import { useState } from "react";

const mockData = [
  { id: "BUS-001", title: "Business Problems Documentation", description: "Define and document specific business problems that custody of AI initiative solves", category: "Business", priority: "P1", status: "Approved", confidence: 75, owner: "Sarah Chen", dueDate: "2024-02-15" },
  { id: "BUS-002", title: "Business Needs Identification", description: "Identify and articulate real business needs driving custody of AI initiative", category: "Business", priority: "P1", status: "In Progress", confidence: 73, owner: "Mark Thompson", dueDate: "2024-02-20" },
  { id: "BUS-003", title: "DevAI Testing Goals & Success Criteria", description: "Establish clear business goals and success criteria for testing DevAI functionality", category: "Business", priority: "P2", status: "Draft", confidence: 70, owner: "Lisa Rodriguez", dueDate: "2024-02-25" },
  { id: "BUS-004", title: "AI Integration Scope Definition", description: "Define scope and objectives of AI integration within custody framework", category: "Business", priority: "P2", status: "Approved", confidence: 65, owner: "David Kim", dueDate: "2024-03-01" },
  { id: "BUS-005", title: "Stakeholder Requirements Analysis", description: "Analyze and document key stakeholder requirements for AI custody", category: "Business", priority: "P3", status: "Pending", confidence: 68, owner: "Jennifer Walsh", dueDate: "2024-03-05" },
  { id: "BUS-006", title: "Risk Assessment Framework", description: "Develop comprehensive risk assessment for AI custody implementation", category: "Business", priority: "P2", status: "In Progress", confidence: 72, owner: "Michael Brown", dueDate: "2024-03-10" }
];

export default function BusinessFoundationPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [data] = useState(mockData);
  
  const filtered = data.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) || item.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || item.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Business Foundation</h1>
          <p className="text-gray-600 max-w-2xl">Core business requirements defining the problems, needs, and objectives driving the AI custody initiative</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            📊 Export
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            + Add Requirement
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Total Requirements</p>
              <p className="text-3xl font-bold text-gray-900">📋 {data.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Approved</p>
              <p className="text-3xl font-bold text-green-600">✅ {data.filter(d => d.status === 'Approved').length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">In Progress</p>
              <p className="text-3xl font-bold text-blue-600">🔄 {data.filter(d => d.status === 'In Progress').length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Avg Confidence</p>
              <p className="text-3xl font-bold text-orange-600">📈 {Math.round(data.reduce((acc, d) => acc + d.confidence, 0) / data.length)}%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search requirements..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
          >
            <option value="All">All Status</option>
            <option value="Approved">Approved</option>
            <option value="In Progress">In Progress</option>
            <option value="Draft">Draft</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left p-4 font-semibold text-gray-900">ID</th>
                <th className="text-left p-4 font-semibold text-gray-900">Requirement</th>
                <th className="text-left p-4 font-semibold text-gray-900">Priority</th>
                <th className="text-left p-4 font-semibold text-gray-900">Status</th>
                <th className="text-left p-4 font-semibold text-gray-900">Confidence</th>
                <th className="text-left p-4 font-semibold text-gray-900">Owner</th>
                <th className="text-left p-4 font-semibold text-gray-900">Due Date</th>
                <th className="text-left p-4 font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <span className="font-mono text-sm text-blue-600">{item.id}</span>
                  </td>
                  <td className="p-4">
                    <div className="max-w-md">
                      <p className="font-medium text-gray-900 mb-1">{item.title}</p>
                      <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={"px-2 py-1 rounded-full text-xs font-medium " + 
                      (item.priority === 'P1' ? 'bg-red-100 text-red-800' : 
                       item.priority === 'P2' ? 'bg-yellow-100 text-yellow-800' : 
                       'bg-gray-100 text-gray-800')
                    }>
                      {item.priority}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={"px-2 py-1 rounded-full text-xs font-medium " + 
                      (item.status === 'Approved' ? 'bg-green-100 text-green-800' :
                       item.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                       item.status === 'Draft' ? 'bg-gray-100 text-gray-800' :
                       'bg-yellow-100 text-yellow-800')
                    }>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-12 bg-gray-200 rounded-full h-2">
                        <div 
                          className={"h-2 rounded-full " + 
                            (item.confidence >= 70 ? 'bg-green-500' : 
                             item.confidence >= 50 ? 'bg-yellow-500' : 'bg-red-500')
                          }
                          style={{ width: `${item.confidence}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">{item.confidence}%</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-gray-900">{item.owner}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-gray-600">{item.dueDate}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors">
                        View
                      </button>
                      <button className="text-gray-600 hover:text-gray-800 text-sm font-medium transition-colors">
                        Edit
                      </button>
                      <button className="text-red-600 hover:text-red-800 text-sm font-medium transition-colors">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No requirements found matching your criteria.</p>
          </div>
        )}
      </div>
    </main>
  );
}