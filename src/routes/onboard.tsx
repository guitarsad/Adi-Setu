import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useArtisans } from "@/lib/artisans-context";
import { BHASHINI_LANGUAGES, STATES, type Artisan, type Channel } from "@/lib/artisans-data";
import { MessageCircle, Phone, Users, Mic, Camera, ShieldCheck, FileCheck, CheckCircle2, XCircle, Play, ArrowLeft, ArrowRight, Loader2, User } from "lucide-react";

export const Route = createFileRoute("/onboard")({
  head: () => ({ meta: [{ title: "Onboard an Artisan — Adi Setu" }, { name: "description", content: "Simulated voice-first artisan onboarding demo." }] }),
  component: OnboardPage,
});

const STEPS = ["Channel", "Language", "Voice conversation", "Photo & identity", "Consent", "Deduplication", "Done"] as const;

interface Captured {
  channel: Channel;
  language: string;
  name: string;
  craft: string;
  village: string;
  district: string;
  state: string;
  tribe: string;
}

function OnboardPage() {
  const navigate = useNavigate();
  const { addArtisan, artisans } = useArtisans();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Captured>({
    channel: "WhatsApp", language: "Hindi", name: "", craft: "", village: "", district: "", state: "", tribe: "",
  });
  const [createdId, setCreatedId] = useState<string | null>(null);
  const [dedupResult, setDedupResult] = useState<"unique" | "merged">("unique");

  const next = () => setStep(s => Math.min(STEPS.length - 1, s + 1));
  const back = () => setStep(s => Math.max(0, s - 1));

  const onComplete = (id: string, merged: boolean) => {
    setCreatedId(id);
    setDedupResult(merged ? "merged" : "unique");
    setStep(6);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <nav className="text-sm text-muted-foreground mb-3">Home / Onboard an Artisan</nav>
      <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
        <h1 className="text-3xl font-bold">Onboard an artisan</h1>
        <div className="flex gap-2 text-xs">
          <span className="rounded-full bg-gov-blue-tint text-gov-blue border border-border px-3 py-1 inline-flex items-center gap-1">
            {data.channel === "WhatsApp" && <MessageCircle className="h-3 w-3" />}
            {data.channel === "IVR" && <Phone className="h-3 w-3" />}
            {data.channel === "Assisted" && <Users className="h-3 w-3" />}
            {data.channel}
          </span>
          <span className="rounded-full bg-gov-blue-tint text-gov-blue border border-border px-3 py-1">{data.language}</span>
        </div>
      </div>

      <div className="h-1.5 w-full rounded-full bg-gov-blue-tint overflow-hidden mb-6" aria-label="progress">
        <div className="h-full bg-saffron transition-all" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
      </div>

      <div className="grid md:grid-cols-[220px_1fr] gap-6">
        {/* Step indicator */}
        <aside aria-label="Steps">
          <ol className="space-y-1">
            {STEPS.map((s, i) => (
              <li key={s} className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm ${i === step ? "bg-gov-blue-tint border border-border" : ""}`}>
                <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${i < step ? "bg-gov-green text-white" : i === step ? "bg-gov-blue text-white" : "bg-muted text-muted-foreground"}`}>
                  {i < step ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
                </span>
                <span className={i === step ? "font-bold text-ink" : "text-muted-foreground"}>{s}</span>
              </li>
            ))}
          </ol>
        </aside>

        <div className="rounded-xl border border-border bg-white p-6 min-h-[420px]">
          {step === 0 && <Step1Channel data={data} setData={setData} />}
          {step === 1 && <Step2Language data={data} setData={setData} />}
          {step === 2 && <Step3Voice data={data} setData={setData} />}
          {step === 3 && <Step4Identity data={data} setData={setData} />}
          {step === 4 && <Step5Consent data={data} />}
          {step === 5 && <Step6Dedup data={data} addArtisan={addArtisan} existingCount={artisans.length} onComplete={onComplete} />}
          {step === 6 && createdId && <Step7Done id={createdId} data={data} merged={dedupResult === "merged"} onView={() => navigate({ to: "/registry/$id", params: { id: createdId } })} onAnother={() => { setStep(0); setCreatedId(null); setData({ channel: "WhatsApp", language: "Hindi", name: "", craft: "", village: "", district: "", state: "", tribe: "" }); }} />}

          {step < 5 && (
            <div className="mt-8 flex justify-between">
              <button onClick={back} disabled={step === 0} className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium disabled:opacity-40">
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
              <button
                onClick={next}
                disabled={
                  (step === 2 && (!data.name || !data.craft || !data.state)) ||
                  (step === 3 && false)
                }
                className="inline-flex items-center gap-2 rounded-md bg-saffron px-5 py-2 text-sm font-semibold text-white disabled:opacity-40 hover:opacity-90"
              >
                Next <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
          {step === 5 && null}
        </div>
      </div>
    </div>
  );
}

/* ---------- Step 1 ---------- */
function Step1Channel({ data, setData }: { data: Captured; setData: (d: Captured) => void }) {
  const opts: { v: Channel; Icon: any; label: string; desc: string }[] = [
    { v: "WhatsApp", Icon: MessageCircle, label: "WhatsApp", desc: "Voice notes over a familiar chat." },
    { v: "IVR", Icon: Phone, label: "Toll-free IVR (call)", desc: "For artisans without a smartphone." },
    { v: "Assisted", Icon: Users, label: "Assisted (field worker)", desc: "TRIFED officer captures in person." },
  ];
  return (
    <div>
      <h2 className="text-xl font-bold">Step 1 — Choose channel</h2>
      <p className="text-sm text-muted-foreground mt-1">How is this artisan reaching us today?</p>
      <div className="mt-5 grid md:grid-cols-3 gap-4">
        {opts.map(({ v, Icon, label, desc }) => {
          const selected = data.channel === v;
          return (
            <button
              key={v}
              type="button"
              aria-pressed={selected}
              onClick={() => setData({ ...data, channel: v })}
              className={`text-left rounded-xl border-2 p-5 transition ${selected ? "border-saffron bg-saffron/5" : "border-border bg-white hover:border-gov-blue"}`}
            >
              <div className="chip-icon mb-3"><Icon className="h-5 w-5" /></div>
              <div className="font-bold">{label}</div>
              <div className="text-sm text-muted-foreground mt-1">{desc}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Step 2 ---------- */
function Step2Language({ data, setData }: { data: Captured; setData: (d: Captured) => void }) {
  return (
    <div>
      <h2 className="text-xl font-bold">Step 2 — Choose language</h2>
      <p className="text-sm text-muted-foreground mt-1">Powered by Bhashini — Government of India's language platform.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {BHASHINI_LANGUAGES.map(l => {
          const selected = data.language === l;
          return (
            <button
              key={l}
              type="button"
              onClick={() => setData({ ...data, language: l })}
              className={`rounded-full px-4 py-2 text-sm font-medium border-2 ${selected ? "bg-gov-blue text-white border-gov-blue" : "bg-white text-ink border-border hover:border-gov-blue"}`}
            >
              {l}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Step 3 ---------- */
interface ChatMsg { from: "sys" | "user"; type: "voice" | "text" | "typing"; text?: string; }

const SCRIPT: Record<string, { prompt: string; answers: string[]; field: keyof Captured }[]> = {
  default: [
    { prompt: "Namaste! Aap kaun sa kaam karte hain? (What craft do you make?)", answers: ["I make Gond painting", "Dhokra metal craft", "Warli painting"], field: "craft" },
    { prompt: "Aapka naam kya hai? (What is your name?)", answers: ["Sunita Devi", "Mangri Bai", "Ramesh Soren"], field: "name" },
    { prompt: "Aap kahan se hain? (Which village and state?)", answers: ["Patangarh, Madhya Pradesh", "Raghurajpur, Odisha", "Bikna, West Bengal"], field: "village" },
    { prompt: "Aap kaunsi janjati se hain? (Which tribe?)", answers: ["Gond", "Santhal", "Warli"], field: "tribe" },
  ],
};

function Waveform({ playing }: { playing: boolean }) {
  return (
    <div className="flex items-end gap-0.5 h-6">
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.span
          key={i}
          className="w-0.5 bg-gov-blue rounded-full"
          animate={playing ? { height: [4, 14, 6, 18, 8, 12, 4][i % 7] } : { height: 4 }}
          transition={{ duration: 0.4, repeat: playing ? Infinity : 0, repeatType: "reverse", delay: i * 0.04 }}
        />
      ))}
    </div>
  );
}

function Step3Voice({ data, setData }: { data: Captured; setData: (d: Captured) => void }) {
  const script = SCRIPT.default;
  const [msgs, setMsgs] = useState<ChatMsg[]>([]);
  const [turn, setTurn] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [listening, setListening] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  // First system prompt
  useEffect(() => {
    if (turn === 0 && msgs.length === 0) {
      setTimeout(() => {
        setMsgs([{ from: "sys", type: "voice", text: script[0].prompt }]);
      }, 400);
    }
  }, []);

  const speak = (text: string) => {
    setPlaying(true);
    try {
      if ("speechSynthesis" in window) {
        const u = new SpeechSynthesisUtterance(text);
        u.rate = 0.95;
        u.onend = () => setPlaying(false);
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
        setTimeout(() => setPlaying(false), 3500);
        return;
      }
    } catch {}
    setTimeout(() => setPlaying(false), 1500);
  };

  const handleSpeak = () => {
    if (turn >= script.length) return;
    const cur = script[turn];
    const answer = cur.answers[Math.floor(Math.random() * cur.answers.length)];
    setListening(true);
    setMsgs(m => [...m, { from: "user", type: "voice", text: answer }]);
    setTimeout(() => {
      setMsgs(m => [...m, { from: "user", type: "typing" }]);
    }, 800);
    setTimeout(() => {
      setMsgs(m => [...m.filter(x => x.type !== "typing"), { from: "user", type: "text", text: answer }]);
      // Fill captured
      const upd = { ...data } as Captured;
      if (cur.field === "village" && answer.includes(",")) {
        const [v, s] = answer.split(",").map(x => x.trim());
        upd.village = v;
        const sd = STATES.find(st => st.state.toLowerCase() === s.toLowerCase());
        upd.state = sd?.state || s;
        upd.district = sd?.districts[0] || "";
      } else if (cur.field === "name") {
        upd.name = answer;
      } else if (cur.field === "craft") {
        upd.craft = answer.replace(/^I make /, "");
      } else if (cur.field === "tribe") {
        upd.tribe = answer;
      }
      setData(upd);
      setListening(false);
      // Next prompt
      const nextTurn = turn + 1;
      setTurn(nextTurn);
      if (nextTurn < script.length) {
        setTimeout(() => {
          setMsgs(m => [...m, { from: "sys", type: "voice", text: script[nextTurn].prompt }]);
        }, 700);
      }
    }, 1800);
  };

  return (
    <div>
      <h2 className="text-xl font-bold">Step 3 — Voice conversation</h2>
      <p className="text-sm text-muted-foreground mt-1">No typing or reading required of the artisan — just speak.</p>

      <div className="mt-4 grid md:grid-cols-[1fr_300px] gap-4">
        {/* Chat */}
        <div className="rounded-xl border border-border bg-[#ECE5DD] p-4 h-[400px] overflow-y-auto">
          <div className="space-y-2">
            <AnimatePresence>
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.from === "sys" ? "justify-start" : "justify-end"}`}
                >
                  <div className={`max-w-[80%] rounded-lg px-3 py-2 text-sm shadow-sm ${m.from === "sys" ? "bg-white" : "bg-[#DCF8C6]"}`}>
                    {m.type === "typing" && (
                      <span className="inline-flex items-center gap-1 text-muted-foreground"><Loader2 className="h-3 w-3 animate-spin" /> transcribing…</span>
                    )}
                    {m.type === "voice" && (
                      <div className="flex items-center gap-2">
                        <button
                          aria-label="Play voice note"
                          onClick={() => m.text && speak(m.text)}
                          className="h-7 w-7 rounded-full bg-gov-blue text-white flex items-center justify-center"
                        >
                          <Play className="h-3.5 w-3.5" />
                        </button>
                        <Waveform playing={playing && m.from === "sys"} />
                        <span className="text-xs text-muted-foreground">0:0{Math.floor(Math.random() * 6) + 2}</span>
                      </div>
                    )}
                    {m.text && m.type !== "typing" && (
                      <div className={`mt-1 text-xs ${m.from === "sys" ? "text-muted-foreground" : "text-ink"}`}>
                        {m.text}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={endRef} />
          </div>
        </div>

        {/* Live form */}
        <div className="rounded-xl border border-border bg-gov-blue-tint p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-gov-blue mb-2">Auto-filled from voice</div>
          {[
            ["Name", data.name],
            ["Craft", data.craft],
            ["Village", data.village],
            ["State", data.state],
            ["Tribe", data.tribe],
          ].map(([k, v]) => (
            <div key={k} className="mb-2">
              <div className="text-xs text-muted-foreground">{k}</div>
              <div className={`rounded-md border bg-white px-3 py-2 text-sm ${v ? "border-gov-green" : "border-border"}`}>{v || <span className="text-muted-foreground">…</span>}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button
          onClick={handleSpeak}
          disabled={listening || turn >= script.length}
          className="inline-flex items-center gap-2 rounded-full bg-saffron px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40 hover:opacity-90"
        >
          <Mic className="h-4 w-4" /> {listening ? "Listening…" : turn >= script.length ? "All answers captured" : "Speak (simulated)"}
        </button>
        <span className="text-xs text-muted-foreground">{turn}/{script.length} answered</span>
      </div>
    </div>
  );
}

/* ---------- Step 4 ---------- */
function Step4Identity({ data, setData }: { data: Captured; setData: (d: Captured) => void }) {
  const [aadhaar, setAadhaar] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [photoOk, setPhotoOk] = useState(false);
  const [productOk, setProductOk] = useState(false);

  const verify = () => {
    if (aadhaar.replace(/\D/g, "").length !== 12) return;
    setVerifying(true);
    setTimeout(() => { setVerifying(false); setVerified(true); }, 1500);
  };

  const tile = "rounded-xl border-2 border-dashed border-border bg-white p-6 text-center flex flex-col items-center gap-3";

  return (
    <div>
      <h2 className="text-xl font-bold">Step 4 — Photo & identity</h2>
      <p className="text-sm text-muted-foreground mt-1">The field worker captures photos and verifies Aadhaar.</p>

      <div className="mt-5 grid md:grid-cols-2 gap-4">
        <button type="button" onClick={() => setPhotoOk(true)} className={tile} aria-label="Capture artisan photo">
          <div className="chip-icon"><Camera className="h-5 w-5" /></div>
          <div className="font-semibold">Capture artisan photo</div>
          {photoOk ? <span className="text-gov-green text-sm inline-flex items-center gap-1"><CheckCircle2 className="h-4 w-4" /> Captured</span> : <span className="text-xs text-muted-foreground">Click to simulate</span>}
        </button>
        <button type="button" onClick={() => setProductOk(true)} className={tile} aria-label="Capture product photo">
          <div className="chip-icon"><Camera className="h-5 w-5" /></div>
          <div className="font-semibold">Capture product photo</div>
          {productOk ? <span className="text-gov-green text-sm inline-flex items-center gap-1"><CheckCircle2 className="h-4 w-4" /> Captured</span> : <span className="text-xs text-muted-foreground">Click to simulate</span>}
        </button>
      </div>

      <div className="mt-6 rounded-xl border border-border bg-gov-blue-tint p-5">
        <div className="flex items-center gap-2 font-bold text-gov-blue"><ShieldCheck className="h-5 w-5" /> Aadhaar verification (simulated)</div>
        <div className="mt-3 flex flex-col sm:flex-row gap-2">
          <input
            inputMode="numeric"
            maxLength={14}
            value={aadhaar}
            onChange={e => setAadhaar(e.target.value.replace(/\D/g, "").slice(0, 12))}
            placeholder="Enter any 12 digits"
            className="flex-1 rounded-md border border-border bg-white px-3 py-2 text-sm font-mono"
            aria-label="Aadhaar number"
            disabled={verified}
          />
          <button
            onClick={verify}
            disabled={verifying || verified || aadhaar.length !== 12}
            className="inline-flex items-center gap-2 rounded-md bg-gov-blue px-5 py-2 text-sm font-semibold text-white disabled:opacity-40 hover:bg-gov-blue-dark"
          >
            {verifying ? <><Loader2 className="h-4 w-4 animate-spin" /> Verifying with Aadhaar…</> : verified ? "Verified" : "Verify"}
          </button>
        </div>
        {verified && (
          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-gov-green/10 text-gov-green px-3 py-1 text-sm font-medium">
            <CheckCircle2 className="h-4 w-4" /> Identity verified · XXXX-XXXX-{aadhaar.slice(-4)}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Step 5 ---------- */
function Step5Consent({ data }: { data: Captured }) {
  const [played, setPlayed] = useState(false);
  const [recording, setRecording] = useState(false);
  const [done, setDone] = useState(false);

  const play = () => {
    setPlayed(true);
    try {
      if ("speechSynthesis" in window) {
        const u = new SpeechSynthesisUtterance("This is your consent notice. Your data will be used only for the tribal artisan registry, in line with the Digital Personal Data Protection framework.");
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
      }
    } catch {}
  };
  const record = () => {
    setRecording(true);
    setTimeout(() => { setRecording(false); setDone(true); }, 2000);
  };

  return (
    <div>
      <h2 className="text-xl font-bold">Step 5 — Voice consent (DPDP)</h2>
      <p className="text-sm text-muted-foreground mt-1">Aligned to the Digital Personal Data Protection framework.</p>

      <div className="mt-5 rounded-xl border border-border bg-gov-blue-tint p-5">
        <div className="font-semibold text-gov-blue">Consent notice</div>
        <p className="mt-2 text-sm text-ink leading-relaxed">
          Your name, craft, photo and Aadhaar status will be stored in the Adi Setu registry,
          used by the Ministry of Tribal Affairs and TRIFED to connect you to schemes, markets and payments.
          You may withdraw your consent at any time.
        </p>
        <button onClick={play} className="mt-3 inline-flex items-center gap-2 rounded-md border-2 border-gov-blue px-4 py-2 text-sm font-semibold text-gov-blue hover:bg-white">
          <Play className="h-4 w-4" /> Play notice in {data.language}
        </button>
        {played && <div className="mt-2 text-xs text-gov-green">✓ Notice played to the artisan.</div>}
      </div>

      <div className="mt-6">
        <button
          onClick={record}
          disabled={recording || done || !played}
          className="inline-flex items-center gap-2 rounded-full bg-saffron px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40 hover:opacity-90"
        >
          {recording ? <><Loader2 className="h-4 w-4 animate-spin" /> Recording consent…</> : done ? <>Recorded</> : <><Mic className="h-4 w-4" /> Record consent</>}
        </button>
        {!played && <span className="ml-3 text-xs text-muted-foreground">Play the notice first.</span>}
      </div>

      {done && (
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-gov-green/10 text-gov-green px-4 py-2 text-sm font-medium">
          <FileCheck className="h-4 w-4" />
          Consent recorded · {data.language} · {new Date().toLocaleString("en-IN")} · witnessed by field worker
        </div>
      )}

      {done && <p className="mt-6 text-sm text-muted-foreground">Click <strong>Next</strong> to run deduplication.</p>}
    </div>
  );
}

/* ---------- Step 6 ---------- */
function Step6Dedup({ data, addArtisan, existingCount, onComplete }: { data: Captured; addArtisan: (a: Artisan) => void; existingCount: number; onComplete: (id: string, merged: boolean) => void; }) {
  const systems = ["TRIFED", "PM Vishwakarma", "Van Dhan", "Handicrafts"] as const;
  const [results, setResults] = useState<(boolean | null)[]>([null, null, null, null]);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    let cancel = false;
    (async () => {
      const findings = systems.map(() => Math.random() < 0.15);
      for (let i = 0; i < systems.length; i++) {
        await new Promise(r => setTimeout(r, 700));
        if (cancel) return;
        setResults(prev => { const c = [...prev]; c[i] = findings[i]; return c; });
      }
      await new Promise(r => setTimeout(r, 600));
      const merged = findings.some(Boolean);
      const stateDef = STATES.find(s => s.state === data.state) || STATES[0];
      const id = `AS-${stateDef.code}-${String(existingCount + 1).padStart(6, "0")}`;
      const today = new Date();
      const artisan: Artisan = {
        id,
        name: data.name || "New Artisan",
        gender: "F",
        craft: data.craft || stateDef.crafts[0],
        tribe: data.tribe || stateDef.tribes[0],
        village: data.village || stateDef.villages[0],
        district: data.district || stateDef.districts[0],
        state: stateDef.state,
        stateCode: stateDef.code,
        language: data.language,
        phoneMasked: `XXXXXX${Math.floor(1000 + Math.random() * 8999)}`,
        upiMasked: `${(data.name || "new").toLowerCase().split(" ")[0].slice(0, 3)}XXX@upi`,
        aadhaarVerified: true,
        consentRecorded: true,
        consentTimestamp: today.toISOString(),
        channel: data.channel,
        source: merged ? "PM Vishwakarma" : "New",
        dedupStatus: merged ? "Merged" : "Unique",
        mergedFrom: merged ? [systems[findings.findIndex(Boolean)]] : undefined,
        onboardedDate: today.toISOString(),
      };
      addArtisan(artisan);
      onComplete(id, merged);
    })();
    return () => { cancel = true; };
  }, [started]);

  return (
    <div>
      <h2 className="text-xl font-bold">Step 6 — Deduplication check</h2>
      <p className="text-sm text-muted-foreground mt-1">Checking against existing Government databases.</p>

      {!started && (
        <div className="mt-6">
          <button onClick={() => setStarted(true)} className="inline-flex items-center gap-2 rounded-md bg-saffron px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90">
            Run deduplication check <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {started && (
        <ul className="mt-5 space-y-2">
          {systems.map((s, i) => (
            <li key={s} className="flex items-center justify-between rounded-lg border border-border bg-white px-4 py-3">
              <span className="font-medium">{s}</span>
              {results[i] === null && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
              {results[i] === false && <span className="inline-flex items-center gap-1 text-gov-green text-sm"><CheckCircle2 className="h-4 w-4" /> No match</span>}
              {results[i] === true && <span className="inline-flex items-center gap-1 text-warn text-sm"><XCircle className="h-4 w-4" /> Match found · merge</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------- Step 7 ---------- */
function Step7Done({ id, data, merged, onView, onAnother }: { id: string; data: Captured; merged: boolean; onView: () => void; onAnother: () => void; }) {
  return (
    <div className="text-center py-6">
      <div className="mx-auto h-16 w-16 rounded-full bg-gov-green/10 flex items-center justify-center text-gov-green">
        <CheckCircle2 className="h-9 w-9" />
      </div>
      <h2 className="mt-4 text-2xl font-bold">{merged ? "Records merged successfully" : "New record created"}</h2>
      <p className="mt-1 text-muted-foreground">{merged ? "An existing record was found in PM Vishwakarma and merged." : "No duplicate found — added to the registry."}</p>

      <div className="mt-6 mx-auto max-w-md rounded-xl border border-border bg-gov-blue-tint p-5 text-left">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center text-gov-blue"><User className="h-6 w-6" /></div>
          <div>
            <div className="font-bold">{data.name || "New Artisan"}</div>
            <div className="mt-1 inline-flex items-center gap-2 rounded-md bg-white border border-gov-blue/20 px-2 py-0.5">
              <span className="text-xs font-semibold text-gov-blue">Adi Setu ID</span>
              <span className="text-xs font-mono font-bold text-gov-blue">{id}</span>
            </div>
          </div>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
          <div><dt className="text-xs text-muted-foreground">Craft</dt><dd className="font-medium">{data.craft || "—"}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Tribe</dt><dd className="font-medium">{data.tribe || "—"}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Village</dt><dd className="font-medium">{data.village || "—"}</dd></div>
          <div><dt className="text-xs text-muted-foreground">State</dt><dd className="font-medium">{data.state || "—"}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Channel</dt><dd className="font-medium">{data.channel}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Language</dt><dd className="font-medium">{data.language}</dd></div>
        </dl>
      </div>

      <div className="mt-6 flex justify-center gap-3 flex-wrap">
        <button onClick={onView} className="inline-flex items-center gap-2 rounded-md bg-gov-blue px-5 py-2 text-sm font-semibold text-white hover:bg-gov-blue-dark">View in registry</button>
        <button onClick={onAnother} className="inline-flex items-center gap-2 rounded-md border-2 border-gov-blue px-5 py-2 text-sm font-semibold text-gov-blue hover:bg-gov-blue-tint">Onboard another</button>
      </div>
    </div>
  );
}
