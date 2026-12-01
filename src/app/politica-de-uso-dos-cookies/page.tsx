import { PaginaView, paginaMetadata } from "@/components/pagina-view";

export function generateMetadata() {
  return paginaMetadata("politica-de-uso-dos-cookies");
}

export default function Page() {
  return <PaginaView slug="politica-de-uso-dos-cookies" />;
}
