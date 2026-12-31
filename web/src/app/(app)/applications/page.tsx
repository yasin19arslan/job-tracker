import type { Metadata } from "next";
import { Suspense } from "react";

import { ApplicationsHeader } from "@/components/applications/applications-header";
import { KanbanBoard } from "@/components/kanban/kanban-board";
import { getMyBoard } from "@/lib/data/applications";

export const metadata: Metadata = { title: "Başvurularım" };

export default function ApplicationsBoardPage() {
  return (
    <>
      <ApplicationsHeader active="board" />
      <Suspense fallback={<p className="text-zinc-500">Yükleniyor...</p>}>
        <BoardContent />
      </Suspense>
    </>
  );
}

// getMyBoard oturumu veritabanından doğrular ve sadece bu kullanıcının
// kayıtlarını getirir. Giriş yoksa kullanıcıyı giriş sayfasına yönlendirir.
async function BoardContent() {
  const columns = await getMyBoard();
  return <KanbanBoard columns={columns} />;
}
