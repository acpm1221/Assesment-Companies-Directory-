export const fetchCompanies = async () => {
  try {
    const res = await fetch("/companies.json");
    if (!res.ok) throw new Error("Failed to fetch");
    return await res.json();
  } catch (err) {
    throw err;
  }
};
