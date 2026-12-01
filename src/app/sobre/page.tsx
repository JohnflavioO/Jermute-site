import { PaginaView, paginaMetadata } from "@/components/pagina-view";

export function generateMetadata() {
  return paginaMetadata("sobre");
}

export default function Page() {
  return <PaginaView slug="sobre" cta />;
}
