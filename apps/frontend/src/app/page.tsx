import Link from "next/link";

export const dynamic = "force-dynamic";

import { Button } from "@/components/ui/button";
import { listCustomers } from "@/lib/api";

export default async function HomePage() {
  const customers = await listCustomers();

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-sm font-semibold text-[#c8102e]">Mindray 客户画像 Demo</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">客户列表</h1>
        <p className="mt-2 text-slate-600">
          选择一家医院检验科，查看 6 个维度的幻灯片式客户画像。
        </p>
        <ul className="mt-8 space-y-4">
          {customers.map((customer) => (
            <li
              key={customer.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h2 className="text-xl font-semibold text-slate-900">
                {customer.name}
              </h2>
              <p className="mt-1 text-sm text-slate-500">{customer.hospitalName}</p>
              <Button asChild className="mt-4">
                <Link href={`/customers/${customer.id}`}>查看客户画像</Link>
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}