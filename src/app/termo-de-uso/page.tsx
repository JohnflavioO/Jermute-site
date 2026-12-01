import { PaginaView, paginaMetadata } from "@/components/pagina-view";

export function generateMetadata() {
  return paginaMetadata("termo-de-uso");
}

export default function Page() {
  return <PaginaView slug="termo-de-uso" />;
}
