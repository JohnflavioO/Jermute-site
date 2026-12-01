import Image from "next/image";

/** Logo oficial JMM. `negativo` = texto branco, para fundos escuros. */
export function Logo({
  negativo = false,
  className,
  preload,
}: {
  negativo?: boolean;
  className?: string;
  preload?: boolean;
}) {
  return (
    <Image
      src={negativo ? "/brand/jmm-logo-negativo.webp" : "/brand/jmm-logo.webp"}
      alt="Jermute Moraes Advocacia"
      width={800}
      height={308}
      preload={preload}
      className={className}
    />
  );
}
