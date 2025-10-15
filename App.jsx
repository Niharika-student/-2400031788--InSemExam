import React, { useState } from 'react';
import './APP.css'; // For styling

const employeeData = [
  { name: 'Alice', department: 'Engineering', salary: 75000 },
  { name: 'Bob', department: 'Marketing', salary: 65000 },
  { name: 'Charlie', department: 'HR', salary: 60000 },
  { name: 'Dana', department: 'Engineering', salary: 80000 },
];

const SortableTable = () => {
  const [data, setData] = useState(employeeData);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const sortTable = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }

    const sorted = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    setSortConfig({ key, direction });
    setData(sorted);
  };

  return (
    <table className="sortable-table">
      <thead>
        <tr>
          <th onClick={() => sortTable('name')}>Name</th>
          <th onClick={() => sortTable('department')}>Department</th>
          <th onClick={() => sortTable('salary')}>Salary</th>
        </tr>
      </thead>
      <tbody>
        {data.map((employee, index) => (
          <tr key={index}>
            <td>{employee.name}</td>
            <td>{employee.department}</td>
            <td>${employee.salary.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SortableTable;
