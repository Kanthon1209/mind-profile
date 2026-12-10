import type { CustomerProfileResponse } from "@/lib/types";

const backendBase =
  process.env.BACKEND_URL?.replace(/\/$/, "") ?? "http://127.0.0.1:8888";

export interface CustomerListItem {
  id: string;
  name: string;
  hospitalName: string;
  createdAt: string;
  updatedAt: string;
}

async function parseJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    throw new Error(`API ${res.status}: ${await res.text()}`);
  }
  return res.json() as Promise<T>;
}

function customersApiUrl(): string {
  if (typeof window !== "undefined") {
    return "/api/v1/customers";
  }
  return `${backendBase}/api/v1/customers`;
}

export async function listCustomers(): Promise<CustomerListItem[]> {
  const data = await parseJson<{ customers: CustomerListItem[] }>(
    await fetch(customersApiUrl(), { cache: "no-store" }),
  );
  return data.customers;
}

export async function getCustomerProfile(
  id: string,
): Promise<CustomerProfileResponse> {
  return parseJson<CustomerProfileResponse>(
    await fetch(`${backendBase}/api/v1/customers/${id}/profile`, {
      cache: "no-store",
    }),
  );
}

export function getClientApiBase(): string {
  return "/api";
}

export async function createCustomer(input: {
  id: string;
  name: string;
  hospitalName: string;
}): Promise<CustomerProfileResponse> {
  const data = await parseJson<{ profile: CustomerProfileResponse }>(
    await fetch(`${getClientApiBase()}/v1/customers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    }),
  );
  return data.profile;
}

export async function duplicateCustomer(
  sourceId: string,
  input: { id: string; name?: string; hospitalName?: string },
): Promise<CustomerProfileResponse> {
  const data = await parseJson<{ profile: CustomerProfileResponse }>(
    await fetch(`${getClientApiBase()}/v1/customers/${sourceId}/duplicate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    }),
  );
  return data.profile;
}

export async function updateCustomerProfile(
  id: string,
  profile: CustomerProfileResponse,
): Promise<CustomerProfileResponse> {
  const data = await parseJson<{ profile: CustomerProfileResponse }>(
    await fetch(`${getClientApiBase()}/v1/customers/${id}/profile`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    }),
  );
  return data.profile;
}