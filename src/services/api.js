const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

export const api = {
  createContact(payload) {
    return request("/api/contact", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  createInternship(payload) {
    return request("/api/internship", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  }
};
