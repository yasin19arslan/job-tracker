import type { Metadata } from "next";
import { Suspense } from "react";

import { ApplicationList } from "@/components/applications/application-list";
import { ApplicationsHeader } from "@/components/applications/applications-header";
import { getMyApplications } from "@/lib/data/applications";

export const metadata: Metadata = { title: "Başvurularım (liste)" };

export default function ApplicationsListPage() {
  return (
    <>
      <ApplicationsHeader active="list" />
      <Suspense fallback={<p className="text-zinc-500">Yükleniyor...</p>}>
        <ListContent />
      </Suspense>
    </>
  );
}

async function ListContent() {
  const applications = await getMyApplications();
  return <ApplicationList applications={applications} />;
}
