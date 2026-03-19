import React from "react";

export default function DynamicForm({ attributes, setFormData, formData }) {
  return (
    <>
      {attributes.map((attr) => (
        <div key={attr.name}>
          <label>{attr.name}</label>
          {attr.type === "text" && (
            <input
              type="text"
              onChange={(e) =>
                setFormData({ ...formData, [attr.name]: e.target.value })
              }
            />
          )}

          {attr.type === "select" && (
            <select
              onChange={(e) =>
                setFormData({
                  ...formData,
                  [attr.name]: e.target.value,
                })
              }
            >
              {attr.options.map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
          )}
        </div>
      ))}
    </>
  );
}
