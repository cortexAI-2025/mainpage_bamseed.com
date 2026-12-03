import Link from "next/link";

export default function GrowLightPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-neutral-800">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-sm text-neutral-400 hover:text-amber-400">
            ← BAMA SEED
          </Link>
          <span className="text-xs text-neutral-500">BAMA GROW Light</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-10">
          <p className="text-amber-400 text-sm tracking-widest uppercase mb-2">Module intégré</p>
          <h1 className="text-3xl font-light mb-4">BAMA GROW Light</h1>
          <p className="text-neutral-400 max-w-2xl">
            Version simplifiée accessible directement dans le navigateur. L’installation de l’application Android BAMA GROW reste facultative. Les données sont synchronisées avec le backend mutualisé.
          </p>
        </div>

        <div className="grid gap-4">
          {[
            { title: "Références & Lots", desc: "Consultation des lots associés à votre compte et traçabilité." },
            { title: "Journaux agronomiques", desc: "Journaux génériques. Saisie et consultation des observations." },
            { title: "Photographies", desc: "Galerie personnelle liée aux références et aux lots." },
            { title: "Documents", desc: "Gestion documentaire partagée avec l’application Android." },
          ].map((item) => (
            <div
              key={item.title}
              className="border border-neutral-800 rounded-2xl p-6 flex justify-between items-start"
            >
              <div>
                <h2 className="font-medium mb-1">{item.title}</h2>
                <p className="text-sm text-neutral-500">{item.desc}</p>
              </div>
              <span className="text-xs text-neutral-600 border border-neutral-800 px-3 py-1 rounded-full">
                Connecté
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 border border-neutral-800 rounded-2xl text-sm text-neutral-500">
          <p>
            L’application Android BAMA GROW (Thin Client) continue d’utiliser la même authentification et les mêmes données. Aucune duplication.
          </p>
        </div>
      </main>
    </div>
  );
}
