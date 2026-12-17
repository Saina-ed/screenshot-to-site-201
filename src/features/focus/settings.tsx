import { Moon, Sun, Eye, ShieldCheck, Timer, Waves } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Shell, PageHeader } from "./shell";
import { useFocus } from "./store";
export function Settings() {
  const { dark, tracking, update, user } = useFocus();
  return (
    <Shell>
      <PageHeader title="Settings" eyebrow="Settings" />
      <main className="page-content">
        <div className="page-intro">
          <div>
            <h1>A space that feels like you.</h1>
            <p>A few small adjustments to make learning a little more comfortable.</p>
          </div>
        </div>
        <section className="settings-section settings-row">
          <div>
            <h3>Appearance</h3>
            <p>Choose the light that works for you.</p>
          </div>
          <div className="segmented">
            <Button
              variant="ghost"
              className={!dark ? "selected" : ""}
              onClick={() => update((s) => ({ ...s, dark: false }))}
            >
              <Sun />
              Light
            </Button>
            <Button
              variant="ghost"
              className={dark ? "selected" : ""}
              onClick={() => update((s) => ({ ...s, dark: true }))}
            >
              <Moon />
              Dark
            </Button>
          </div>
        </section>
        <section className="settings-section settings-row">
          <div>
            <h3>Simulated focus tracking</h3>
            <p>
              Mouse dwell brings a note into focus. After 12 seconds of inactivity, a gentle
              reminder appears. No webcam is used.
            </p>
          </div>
          <Button
            variant={tracking ? "default" : "outline"}
            onClick={() => update((s) => ({ ...s, tracking: !s.tracking }))}
          >
            <Eye />
            {tracking ? "Tracking on" : "Tracking off"}
          </Button>
        </section>
        <section className="settings-section">
          <h3>Demo account</h3>
          <p>{user ? `${user.name} · ${user.email}` : "You’re exploring the demo workspace."}</p>
          <p>
            Demo sign-in is stored on this device only. It is not production-grade account security.
          </p>
        </section>
        <section className="settings-section">
          <h3 className="flex gap-2 items-center">
            <ShieldCheck size={18} />
            Your learning is private
          </h3>
          <p>
            Eye data stays on this device. This prototype records card views, not camera or eye
            data.
          </p>
        </section>
        <h2 className="mt-8">Coming soon</h2>
        <div className="coming-soon-grid">
          <article className="coming-soon-card">
            <Timer className="text-muted-foreground" />
            <span>COMING SOON</span>
            <h3>Timed break reminders</h3>
            <p>A gentle invitation to take a breath after 20 minutes of learning.</p>
          </article>
          <article className="coming-soon-card">
            <Waves className="text-muted-foreground" />
            <span>NOT IN THIS VERSION</span>
            <h3>Overload detection</h3>
            <p>Thoughtful break suggestions when learning starts to feel like a lot.</p>
          </article>
        </div>
      </main>
    </Shell>
  );
}
