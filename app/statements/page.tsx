import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

type Company = {
  id: number;
  name: string;
  note: string | null;
};

export default async function StatementsPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("companies")
    .select("id, name, note");

  if (error) {
    return (
      <main>
        <Link href="/">Home</Link>
        <h1>Companies</h1>
        <p>Error: {error.message}</p>
      </main>
    );
  }

  const companies: Company[] = data ?? [];

  return (
    <main>
      <Link href="/">Home</Link>
      <h1>Companies</h1>

      {companies.length === 0 ? (
        <p>No companies to show right now.</p>
      ) : (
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
      )}
    </main>
  );
}
