import type { CustomerProfileResponse } from "@/lib/types";

const backendBase =
  process.env.BACKEND_URL?.replace(/\/$/, "") ?? "http://127.0.0.1:8888";

async function parseJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    throw new Error(`API ${res.status}: ${await res.text()}`);
  }
  return res.json() as Promise<T>;
}

export async function listCustomers(): Promise<
  { id: string; name: string; hospitalName: string }[]
> {
  const data = await parseJson<{ customers: { id: string; name: string; hospitalName: string }[] }>(
    await fetch(`${backendBase}/api/v1/customers`, { cache: "no-store" }),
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

export async function getCustomerProfileClient(
  id: string,
): Promise<CustomerProfileResponse> {
  return parseJson<CustomerProfileResponse>(
    await fetch(`${getClientApiBase()}/v1/customers/${id}/profile`),
  );
}