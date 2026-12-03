import Link from "next/link";

export default function AdminPage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-neutral-800">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-sm text-neutral-400 hover:text-amber-400">
            ← BAMA SEED
          </Link>
          <span className="text-xs text-neutral-500 border border-neutral-700 px-3 py-1 rounded-full">
            Back-office
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-light mb-2">Administration centralisée</h1>
        <p className="text-neutral-400 mb-10">
          Interface de gestion du référentiel génétique, des utilisateurs, de la traçabilité et de la conformité.
          Accès restreint. Non déployé en production.
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          {[
            { title: "Référentiel génétique", desc: "21 références historiques. Édition contrôlée." },
            { title: "Utilisateurs & permissions", desc: "Rôles, authentification commune web/APK." },
            { title: "Traçabilité des lots", desc: "Suivi des lots et documents associés." },
            { title: "Journaux d’audit", desc: "Préparation REDLAC. Journalisation des actions." },
            { title: "Traductions", desc: "FR, EN, ES, DE, IT (extension AR/PT prévue)." },
            { title: "Conformité réglementaire", desc: "Fonctionnalités commerciales désactivées." },
          ].map((item) => (
            <div
              key={item.title}
              className="border border-neutral-800 rounded-2xl p-6"
            >
              <h2 className="font-medium mb-1">{item.title}</h2>
              <p className="text-sm text-neutral-500">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-sm text-neutral-500 border-t border-neutral-800 pt-8">
          <p>Made in Morocco — Since 2017 · Ingénierie AIWORKPAY</p>
          <p className="mt-1">Aucun déploiement en production sans validation du fondateur.</p>
        </div>
      </main>
    </div>
  );
}
