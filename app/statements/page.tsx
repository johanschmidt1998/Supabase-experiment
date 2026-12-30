import { Suspense } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

type Company = {
  id: number;
  name: string;
  note: string | null;
};

export default function StatementsPage() {
  return (
    <main>
      <Link href="/">Home</Link>
      <h1>Companies</h1>
      <Suspense fallback={<p>Loading companies...</p>}>
        <CompanyList />
      </Suspense>
    </main>
  );
}

async function CompanyList() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("companies")
    .select("id, name, note");

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  const companies: Company[] = data ?? [];

  if (companies.length === 0) {
    return <p>No companies to show right now.</p>;
  }

  return (
    <>
      <p>Number of companies: {companies.length}</p>
      <ul>
        {companies.map((company) => (
          <li key={company.id}>
            {company.name}
            {company.note && <p>Note: {company.note}</p>}
          </li>
        ))}
      </ul>
    </>
  );
}
