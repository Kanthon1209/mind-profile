import Link from "next/link";

export const dynamic = "force-dynamic";

import { CustomerHistoryPanel } from "@/components/customers/CustomerHistoryPanel";
import { Button } from "@/components/ui/button";
import { listCustomers } from "@/lib/api";

export default async function HomePage() {
  const customers = await listCustomers();

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <p className="text-sm font-semibold text-[#c8102e]">Mindray 客户画像</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">客户画像工作台</h1>
        <p className="mt-2 text-slate-600">
          编辑并保存客户信息后，六维画像页会即时按保存内容展示。
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/customers/huangpi-lab/edit">编辑样本客户（黄陂）</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/customers/huangpi-lab">查看样本画像</Link>
          </Button>
        </div>
        <div className="mt-10">
          <CustomerHistoryPanel initialCustomers={customers} />
        </div>
      </div>
    </main>
  );
}