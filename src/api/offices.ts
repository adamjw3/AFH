import type { Office } from "../types/office";

export const PAGE_SIZE = 4;
export const MAX_RESULTS = 12;

export const fetchOffices = async (): Promise<Office[]> => {
  const res = await fetch("api/v1/locations");
  if (!res.ok) throw new Error('Failed to fetch offices');
  return res.json();
};