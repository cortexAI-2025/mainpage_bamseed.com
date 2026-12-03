import Link from "next/link";

export default function EspacePage() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-neutral-800">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-sm text-neutral-400 hover:text-amber-400">
            ← BAMA SEED
          </Link>
          <span className="text-xs text-neutral-500">Espace utilisateur</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-light mb-4">Espace utilisateur</h1>
        <p className="text-neutral-400 mb-10 max-w-2xl">
          Authentification commune avec l’application BAMA GROW. Les données documentaires, historiques, lots et journaux sont synchronisés entre le Fat Client Web et le Thin Client Android.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-neutral-800 rounded-2xl p-6">
            <h2 className="font-medium mb-2">Historique personnel</h2>
            <p className="text-sm text-neutral-500">Traçabilité des lots et documents associés à votre compte.</p>
          </div>
          <div className="border border-neutral-800 rounded-2xl p-6">
            <h2 className="font-medium mb-2">Gestion documentaire</h2>
            <p className="text-sm text-neutral-500">Photographies, références et archives personnelles.</p>
          </div>
          <Link
            href="/grow"
            className="border border-amber-500/30 rounded-2xl p-6 hover:border-amber-500/60 transition block"
          >
            <h2 className="font-medium text-amber-400 mb-2">BAMA GROW Light</h2>
            <p className="text-sm text-neutral-500">
              Version web simplifiée. Consultation et gestion des journaux agronomiques sans installer l’APK.
            </p>
          </Link>
          <div className="border border-neutral-800 rounded-2xl p-6 opacity-60">
            <h2 className="font-medium mb-2">Authentification</h2>
            <p className="text-sm text-neutral-500">Module d’authentification sécurisée à connecter (API commune).</p>
          </div>
        </div>
      </main>
    </div>
  );
}
