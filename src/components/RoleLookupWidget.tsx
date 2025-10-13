import React, { useState, useEffect } from 'react';
import './RoleLookupWidget.css';

interface Role {
  title: string;
  summary: string;
  responsibilities: string[];
  skills: string[];
  certifications: string[];
  salaryRange: string;
}

const RoleLookupWidget: React.FC = () => {
  const [roles, setRoles] = useState<Role[]>([]);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  useEffect(() => {
    fetch(process.env.PUBLIC_URL + '/data/it_roles_dataset.json')
      .then((res) => res.json())
      .then((data) => setRoles(data));
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const role = roles.find((r) => r.title === event.target.value);
    setSelectedRole(role || null);
  };

  return (
    <div className="role-widget">
      <h2>Tech Tony – IT Role Explorer</h2>
      <select onChange={handleChange} defaultValue="">
        <option value="" disabled>Select a role</option>
        {roles.map((role) => (
          <option key={role.title} value={role.title}>{role.title}</option>
        ))}
      </select>

      {selectedRole && (
        <div className="role-details">
          <h3>{selectedRole.title}</h3>
          <p><strong>Summary:</strong> {selectedRole.summary}</p>
          <p><strong>Responsibilities:</strong></p>
          <ul>{selectedRole.responsibilities.map((r, i) => <li key={i}>{r}</li>)}</ul>
          <p><strong>Skills:</strong></p>
          <ul>{selectedRole.skills.map((s, i) => <li key={i}>{s}</li>)}</ul>
          <p><strong>Certifications:</strong></p>
          <ul>{selectedRole.certifications.map((c, i) => <li key={i}>{c}</li>)}</ul>
          <p><strong>Salary Range:</strong> {selectedRole.salaryRange}</p>
        </div>
      )}
    </div>
  );
};

export default RoleLookupWidget;
