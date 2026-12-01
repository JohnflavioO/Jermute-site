import { PaginaView, paginaMetadata } from "@/components/pagina-view";

export function generateMetadata() {
  return paginaMetadata("politica-de-privacidade");
}

export default function Page() {
  return <PaginaView slug="politica-de-privacidade" />;
}
