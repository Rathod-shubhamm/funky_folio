"use client";

import { useRef, useState } from "react";
import { Headset, Pause, Play, RotateCcw } from "lucide-react";
import styles from "./VoiceOps.module.css";

const timeline = [
  { time: 0, label: "Caller", text: "Hi, can I move tomorrow’s delivery to Friday?" },
  { time: 2.9, label: "Tool", text: "check_slots(Friday) → 2–4 PM available" },
  { time: 4.45, label: "Agent", text: "Let me check. I have an opening on Friday, between two and four. Does that work?" },
  { time: 9.9, label: "Caller", text: "Yes, that’s perfect. Let’s do that." },
  { time: 12.3, label: "Tool", text: "reschedule(Friday, 2–4 PM) → booked" },
  { time: 13.7, label: "Agent", text: "You’re all set. Your delivery is booked for Friday, between two and four." },
];

// RMS levels sampled from delivery-demo.mp3, so the waveform is visible before playback.
const peaks = [
  63,93,40,7,66,57,51,45,78,54,46,58,63,29,49,67,51,13,5,5,5,5,5,5,5,5,5,62,
  68,92,82,32,5,52,67,93,68,45,63,68,76,46,29,5,39,70,53,74,41,75,32,5,5,53,85,
  55,69,10,5,5,10,69,47,56,19,55,37,8,5,59,44,58,61,52,9,5,5,5,5,5,5,5,5,5,
  82,100,50,65,7,5,62,93,41,42,49,85,16,47,83,55,29,5,29,67,46,69,36,55,24,5,5,5,
];

const metrics = [
  ["0 → 12/12", "Successful tool calls"],
  ["≈50%", "Lower transcription costs in two deployments"],
  ["30K → 24K", "Tokens per prompt"],
  ["≈13K", "Calls scored with a 45-question review"],
];

const views = ["Transcript", "Pipeline", "Call review"] as const;
const stages = [
  ["Detect speech", "Voice activity detection filters out silence before transcription."],
  ["Transcribe", "Speech recognition turns the caller’s request into text."],
  ["Choose an action", "The agent checks open slots, then waits for the caller’s approval before booking."],
  ["Speak", "Text-to-speech reads the confirmed delivery window back to the caller."],
];
const review = [
  ["Intent", "Reschedule a delivery"],
  ["Tool calls", "One availability check and one booking update"],
  ["Consent", "Caller agreed before the booking changed"],
  ["Outcome", "Friday, 2–4 PM confirmed"],
];
const clock = (seconds: number) => `0:${String(Math.floor(seconds)).padStart(2, "0")}`;

function CallPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [duration, setDuration] = useState(18.29);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const [view, setView] = useState<typeof views[number]>("Transcript");
  const current = timeline.findLastIndex((line) => time >= line.time);
  const ended = time >= duration;

  function seek(seconds: number) {
    if (!audio.current) return;
    audio.current.currentTime = seconds;
    setTime(seconds);
  }

  function toggle() {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) return player.pause();
    if (ended) seek(0);
    setError(false);
    player.play().catch((err) => {
      if (err.name !== "AbortError") setError(true);
    });
  }

  return (
    <div className={styles.console}>
      <audio ref={audio} src="/delivery-demo.mp3" preload="metadata"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); setTime(duration); }}
        onError={() => setError(true)} />
      <div className={styles.deck}>
        <div className={styles.label}>
          <span>Delivery change</span>
          <small>Synthetic demo</small>
        </div>
        <div className={styles.controls}>
          <button type="button" onClick={toggle} className={styles.play}
            aria-label={playing ? "Pause demo" : ended ? "Replay demo" : "Play demo"}>
            {playing ? <Pause fill="currentColor" /> : ended ? <RotateCcw /> : <Play fill="currentColor" />}
          </button>
          <div className={styles.wave}>
            <svg viewBox="0 0 448 100" preserveAspectRatio="none" aria-hidden="true">
              {peaks.map((height, i) => (
                <rect key={i} x={4 * i} y={(100 - height) / 2} width="2.6" height={height}
                  fill={i / peaks.length < time / duration ? "var(--color-gold)" : "var(--color-ice)"} />
              ))}
            </svg>
            <input type="range" min={0} max={duration} step="0.01" value={time}
              aria-label="Seek demo" aria-valuetext={clock(time)}
              onChange={(event) => seek(event.target.valueAsNumber)} />
          </div>
          <span className={styles.time}>{clock(time)} / {clock(duration)}</span>
        </div>
        {error && <p role="alert">Playback unavailable. <a href="/delivery-demo.mp3">Open the audio file</a></p>}
      </div>
      <div className={styles.switcher} role="group" aria-label="Demo view">
        {views.map((name) => (
          <button key={name} type="button" aria-pressed={view === name} onClick={() => setView(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className={styles.sheet}>
        {view === "Transcript" ? (
          <ol>
            {timeline.map(({ time, label, text }, i) => (
              <li key={time}>
                <button type="button" className={styles.line} data-tool={label === "Tool"}
                  aria-current={current === i && !ended ? "step" : undefined}
                  onClick={() => seek(time)} title="Jump to this moment">
                  <b>{label}</b><span>{text}</span>
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <dl>
            {(view === "Pipeline" ? stages : review).map(([title, body]) => (
              <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}

export default function VoiceOps() {
  return (
    <section id="voice-ops" aria-labelledby="voice-title" className={styles.section}>
      <div className={styles.copy}>
        <h2 id="voice-title">Voice Ops <span><Headset strokeWidth={2.5} aria-hidden="true" /></span></h2>
        <p>I shipped voice agents for four enterprise clients across insurance, e-commerce,
          visa services and telecom. I worked directly with each team from the first requirements
          call through launch and production support.</p>
        <dl className={styles.stats}>
          {metrics.map(([value, label]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </div>
      <CallPlayer />
    </section>
  );
}
