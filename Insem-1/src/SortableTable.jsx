import React, { useState } from "react";

function SortableTable() {
  const data = [
    { name: "Alice", department: "HR", salary: 45000 },
    { name: "Bob", department: "Engineering", salary: 70000 },
    { name: "Charlie", department: "Sales", salary: 55000 },
    { name: "David", department: "Marketing", salary: 48000 },
    { name: "Eve", department: "Engineering", salary: 72000 },
  ];

  const [employees, setEmployees] = useState(data);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    const sorted = [...employees].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setEmployees(sorted);
    setSortConfig({ key, direction });
  };

  return (
    <div className="container">
      <h2>Employee Data</h2>
      <table>
        <thead>
          <tr>
            <th onClick={() => handleSort("name")}>
              Name {sortConfig.key === "name" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
            <th onClick={() => handleSort("department")}>
              Department{" "}
              {sortConfig.key === "department"
                ? sortConfig.direction === "asc"
                  ? "▲"
                  : "▼"
                : ""}
            </th>
            <th onClick={() => handleSort("salary")}>
              Salary {sortConfig.key === "salary" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
            </th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp, i) => (
            <tr key={i}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SortableTable;
