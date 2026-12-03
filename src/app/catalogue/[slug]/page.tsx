import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { varieties } from "@/lib/varieties";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function VarietyPage({ params }: Props) {
  const { slug } = await params;
  const variety = varieties.find((v) => v.slug === slug);

  if (!variety) notFound();

  return (
    <div className="min-h-screen">
      <header className="border-b border-neutral-800">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <Link href="/" className="text-sm text-neutral-400 hover:text-amber-400">
            ← Catalogue
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="relative aspect-square rounded-3xl overflow-hidden border border-neutral-800">
            <Image
              src={`/vignettes/${variety.file}`}
              alt={variety.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div>
            <p className="text-amber-400 text-sm tracking-widest uppercase mb-2">
              {variety.type} · ID {variety.product_id}
            </p>
            <h1 className="text-4xl md:text-5xl font-light mb-4">{variety.name}</h1>
            <p className="text-neutral-400 mb-8 leading-relaxed">{variety.scene}</p>

            {variety.status === "out_of_stock" && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 text-amber-400 text-sm mb-8">
                Historiquement en rupture de stock
              </div>
            )}

            <div className="space-y-4 text-sm text-neutral-500 border-t border-neutral-800 pt-8">
              <p>Fiche variétale complète et données génétiques à compléter depuis les archives historiques.</p>
              <p>Aucune caractéristique inventée. Traçabilité et journaux agronomiques disponibles dans l’espace utilisateur et BAMA GROW Light.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export async function generateStaticParams() {
  return varieties.map((v) => ({ slug: v.slug }));
}
