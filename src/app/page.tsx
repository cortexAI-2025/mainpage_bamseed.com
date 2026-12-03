import Image from "next/image";
import Link from "next/link";
import { varieties } from "@/lib/varieties";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-neutral-800 bg-neutral-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-emerald-600 flex items-center justify-center text-neutral-950 font-bold text-lg">
              B
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">BAMA SEED</h1>
              <p className="text-xs text-neutral-400">Made in Morocco — Since 2017</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <Link href="#catalogue" className="hover:text-amber-400 transition">
              Catalogue
            </Link>
            <Link href="/espace" className="hover:text-amber-400 transition">
              Espace utilisateur
            </Link>
            <Link href="/grow" className="hover:text-amber-400 transition">
              BAMA GROW Light
            </Link>
            <span className="text-neutral-500 text-xs border border-neutral-700 px-3 py-1 rounded-full">
              APK BAMA GROW
            </span>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/40 via-neutral-950 to-neutral-950" />
        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-16 text-center">
          <p className="text-amber-400 text-sm tracking-widest uppercase mb-4">
            Banque de graines · Patrimoine génétique marocain
          </p>
          <h2 className="text-5xl md:text-7xl font-light tracking-tight mb-6">
            BAMA SEED
          </h2>
          <p className="text-xl md:text-2xl text-neutral-300 max-w-2xl mx-auto mb-10">
            Préservation du Kif Beldia et des landraces du Rif depuis 2017.
            <br />
            21 références historiques.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#catalogue"
              className="px-8 py-3 bg-amber-500 text-neutral-950 rounded-full font-medium hover:bg-amber-400 transition"
            >
              Découvrir le catalogue
            </a>
            <Link
              href="/espace"
              className="px-8 py-3 border border-neutral-700 rounded-full hover:border-amber-500/50 transition"
            >
              Accéder à mon espace
            </Link>
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section id="catalogue" className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-12 text-center">
          <h3 className="text-3xl md:text-4xl font-light mb-3">Catalogue génétique</h3>
          <p className="text-neutral-400">
            21 références historiques — vignettes originales BAMA SEED
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {varieties.map((v) => (
            <Link
              key={v.product_id}
              href={`/catalogue/${v.slug}`}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 hover:border-amber-500/40 transition"
            >
              <Image
                src={`/vignettes/${v.file}`}
                alt={v.name}
                fill
                className="object-cover transition group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-sm font-medium leading-tight">{v.name}</p>
                <p className="text-[10px] text-neutral-400 mt-0.5 uppercase tracking-wider">
                  {v.type}
                  {v.status === "out_of_stock" && (
                    <span className="ml-2 text-amber-500">· Rupture</span>
                  )}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-800 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12 text-sm text-neutral-500">
          <div className="flex flex-col md:flex-row justify-between gap-8">
            <div>
              <p className="text-neutral-300 font-medium">BAMA SEED</p>
              <p>Made in Morocco — Since 2017</p>
              <p className="mt-2">Ingénierie logicielle : AIWORKPAY</p>
            </div>
            <div className="text-right">
              <p>Fonctionnalités commerciales désactivées</p>
              <p className="text-xs mt-1">Soumises à validation réglementaire</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
