import React from "react";

function CompanyTable({ paged }) {
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Company</th>
          <th>Location</th>
          <th>Industry</th>
        </tr>
      </thead>
      <tbody>
        {paged.length === 0 ? (
          <tr>
            <td colSpan="4" className="state empty">
              No companies found.
            </td>
          </tr>
        ) : (
          paged.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.location}</td>
              <td>{c.industry}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default CompanyTable;
