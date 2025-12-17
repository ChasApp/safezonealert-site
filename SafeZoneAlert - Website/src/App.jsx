// src/App.jsx

export default function App() {
  const iosUrl = "#"; // replace with App Store link when ready
  const androidUrl = "#"; // replace with Play Store link when ready

  const video1 = "https://www.youtube.com/embed/_D3Umr1vsZ0";
  const video2 = "https://www.youtube.com/embed/9_Sq6G76bxQ";
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur bg-slate-950/70 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-emerald-400/20 ring-1 ring-emerald-300/30 grid place-items-center">
              <span className="text-emerald-300 font-bold">SZ</span>
            </div>
            <span className="font-semibold tracking-tight">SafeZoneAlert</span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
            <a href="#how" className="hover:text-white">
              How it works
            </a>
            <a href="#safety" className="hover:text-white">
              Why it matters
            </a>
            <a href="#videos" className="hover:text-white">
              Videos
            </a>
            <a href="#privacy" className="hover:text-white">
              Privacy
            </a>
            <a href="#faq" className="hover:text-white">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#downloads"
              className="hidden sm:inline-flex rounded-xl bg-white text-slate-900 px-4 py-2 font-semibold hover:bg-white/90"
            >
              Download iOS
            </a>
            <a
              href="#downloads"
              className="inline-flex rounded-xl bg-emerald-500 px-4 py-2 text-slate-900 font-semibold hover:bg-emerald-400"
            >
              Download Android
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/60 via-sky-500/40 to-transparent" />
        <div className="mx-auto max-w-7xl px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Because a missed sign should never cost a child’s safety
            </h1>
            <p className="mt-5 text-white/80 text-lg">
              <strong>SafeZoneAlert</strong> gives drivers calm, timely{" "}
              <strong>voice alerts</strong> as they approach school and
              playground zones—so kids stay safe and you keep your eyes on the
              road. Side benefit: fewer unwanted tickets.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#videos"
                className="rounded-2xl bg-white text-slate-900 px-6 py-3 font-semibold hover:bg-white/90"
              >
                Watch the videos
              </a>
              <a
                href="#how"
                className="rounded-2xl border border-white/20 px-6 py-3 hover:border-white/40"
              >
                How it works
              </a>
            </div>
            <p className="mt-4 text-xs text-white/60">
              Privacy first: no ads, no tracking, no data collection. Ever.
            </p>
          </div>

          <div className="relative rounded-2xl ring-1 ring-white/10 p-6 bg-white/5">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-sm">Hands-free voice alerts</p>
                <p className="mt-2 text-2xl font-bold text-emerald-300">
                  Eyes on the road
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-sm">Auto-on at 30 km/h (20 mph)</p>
                <p className="mt-2 text-2xl font-bold text-emerald-300">
                  No buttons needed
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-sm">School &amp; playground zones</p>
                <p className="mt-2 text-2xl font-bold text-emerald-300">
                  Safety where kids are
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-4">
                <p className="text-sm">Privacy by design</p>
                <p className="mt-2 text-2xl font-bold text-emerald-300">
                  No tracking. Period.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold">How it works</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6">
            <span className="text-white/50 text-sm">01</span>
            <h3 className="mt-2 font-semibold">It knows when you're driving</h3>
            <p className="mt-2 text-white/80 text-sm">
              SafeZoneAlert runs quietly in the background and automatically
              activates when you’re moving at ~30 km/h (20 mph) or more—no
              buttons, no distraction.
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6">
            <span className="text-white/50 text-sm">02</span>
            <h3 className="mt-2 font-semibold">
              It recognizes child-safety zones
            </h3>
            <p className="mt-2 text-white/80 text-sm">
              Using a verified map of school and playground zones, the app
              watches ahead for reduced-speed areas along your route.
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6">
            <span className="text-white/50 text-sm">03</span>
            <h3 className="mt-2 font-semibold">
              It speaks up—so you stay focused
            </h3>
            <p className="mt-2 text-white/80 text-sm">
              Clear, timely voice alerts tell you you’re entering a zone. Keep
              both hands on the wheel and eyes on the road.
            </p>
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section id="safety" className="mx-auto max-w-7xl px-4 py-16">
        <div className="rounded-3xl bg-emerald-500/10 ring-1 ring-emerald-400/20 p-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Why it matters</h2>
            <p className="mt-3 text-white/80">
              Kids are unpredictable. A ball rolls, a scooter turns, a crosswalk
              fills quickly. SafeZoneAlert adds a calm, timely reminder in the
              exact places families need drivers to slow down.
            </p>
            <ul className="mt-6 space-y-2 text-white/80 text-sm list-disc list-inside">
              <li>
                Extra awareness around schools and playgrounds—before and after
                school, evenings, weekends.
              </li>
              <li>
                Supports parents, teachers, and crossing guards working to keep
                children safe.
              </li>
              <li>
                Side benefit: helps drivers avoid tickets and insurance
                increases from missed signs.
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-5">
              <h3 className="font-semibold text-emerald-300">
                Protects kids where it matters
              </h3>
              <p className="mt-2 text-sm text-white/80">
                Extra awareness where children walk, bike, and play—before and
                after school, evenings, and weekends.
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-5">
              <h3 className="font-semibold text-emerald-300">
                Zero friction for drivers
              </h3>
              <p className="mt-2 text-sm text-white/80">
                Hands-free voice prompts. No unlocking phones, no glancing at
                screens.
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-5">
              <h3 className="font-semibold text-emerald-300">
                Privacy first, full stop
              </h3>
              <p className="mt-2 text-sm text-white/80">
                No ads. No tracking. No data collection—ever. Everything runs
                locally on your device.
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-5">
              <h3 className="font-semibold text-emerald-300">
                Side benefit: fewer tickets
              </h3>
              <p className="mt-2 text-sm text-white/80">
                By making reduced-speed zones obvious, SafeZoneAlert helps you
                avoid costly fines and insurance hikes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Videos */}
      <section id="videos" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold">See it in action</h2>
        <p className="mt-2 text-white/80">
          These are the same clips we use on GoFundMe—one short emotional spot,
          one longer real-life demo.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="aspect-video w-full rounded-2xl bg-black/50 ring-1 ring-white/10 overflow-hidden">
            <iframe
              className="w-full h-full"
              src={video1}
              title="SafeZoneAlert — Short Spot"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <div className="aspect-video w-full rounded-2xl bg-black/50 ring-1 ring-white/10 overflow-hidden">
            <iframe
              className="w-full h-full"
              src={video2}
              title="SafeZoneAlert — Real Demo"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Download CTA */}
      <section id="downloads" className="mx-auto max-w-7xl px-4 pb-8">
        <div className="rounded-3xl bg-white/5 ring-1 ring-white/10 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-extrabold">Get SafeZoneAlert</h3>
            <p className="mt-1 text-white/80">
              Download the app and help make your community safer for kids.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={iosUrl}
              className="inline-flex rounded-2xl bg-white text-slate-900 px-6 py-3 font-semibold hover:bg-white/90"
            >
              Download on iOS
            </a>
            <a
              href={androidUrl}
              className="inline-flex rounded-2xl bg-emerald-500 px-6 py-3 text-slate-900 font-semibold hover:bg-emerald-400"
            >
              Get it on Android
            </a>
          </div>
        </div>
      </section>

      {/* Privacy section */}
      <section id="privacy" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold">Privacy &amp; data</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6">
            <h3 className="font-semibold text-emerald-300">Privacy first</h3>
            <p className="mt-2 text-sm text-white/80">
              SafeZoneAlert is built as a privacy-first app. Location and motion
              data are processed **on your device** solely for the purpose of
              generating zone alerts.
            </p>
            <ul className="mt-3 text-sm text-white/80 list-disc list-inside space-y-1">
              <li>No analytics SDKs</li>
              <li>No ad tracking</li>
              <li>No user profiles</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6">
            <h3 className="font-semibold text-emerald-300">Privacy policy</h3>
            <p className="mt-2 text-sm text-white/80">
              Full details on what the app does and does not collect are in the
              published privacy policy used for both the App Store and Google
              Play:
            </p>
            <p className="mt-3 text-sm">
              <span className="text-white/70">Website:&nbsp;</span>
              <a
                href="https://safezonealert.ca"
                className="text-emerald-300 underline underline-offset-2 hover:text-emerald-200"
              >
                safezonealert.ca
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold">FAQ</h2>
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6">
            <h3 className="font-semibold">Do I need to remember to turn it on?</h3>
            <p className="mt-2 text-white/80 text-sm">
              No. SafeZoneAlert auto-starts when you’re moving at ~30 km/h
              (20 mph) and pauses when you stop or when reduced limits aren’t
              enforced.
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6">
            <h3 className="font-semibold">Does it record or share my data?</h3>
            <p className="mt-2 text-white/80 text-sm">
              No. SafeZoneAlert does not advertise, track, or collect data at
              all. Alerts are triggered locally on your phone.
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6">
            <h3 className="font-semibold">Will it work in my city?</h3>
            <p className="mt-2 text-white/80 text-sm">
              We’re expanding as quickly as possible. Download the app to see
              current coverage and request your city from inside the app.
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6">
            <h3 className="font-semibold">Which phones are supported?</h3>
            <p className="mt-2 text-white/80 text-sm">
              We’re targeting modern iOS and Android devices. Specific OS
              versions are listed on the download pages.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-white/60">
          <p>
            © {year} SafeZoneAlert. All rights reserved.
          </p>
          <p className="mt-2">
            Privacy first: no ads, no tracking, no data collection.
          </p>
        </div>
      </footer>
    </div>
  );
}
