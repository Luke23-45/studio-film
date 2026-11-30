#!/usr/bin/env python3
"""FlexCore SFX-only programme — built strictly from FLEXCORE-SCREENPLAN.md §3 audio cues.
Transient/foley cues only. NO pads, NO chords, NO swells, NO pulse groove (that layer was
the 'old background music' the founder ordered removed; the new bed replaces it).
Global frames at 30fps; shot starts: S01 0, S02 105, S03 195, S04 315, S05 420, S06 555,
S07 660, S08 825, S09 960, S10 1095, S11 1230, S12 1320.
Musical cues in the plan are dropped or converted to effects:
  S04 fifth-chord +92f -> dropped. S08 'lock chord' +54f -> pressurized hiss + clunk.
  S09 'harmonic sweep' +88f -> short sonar sweep transient + lock click + soft bass hit.
  S12 warm sustain -> dropped (the new bed's own decay covers the close).
S06 and S11 have no audio cues in the plan -> hum/nothing, as written.
"""
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
DUR = 48.0
N = int(SR * DUR)
FPS = 30.0
rng = np.random.default_rng(11)
mix = np.zeros((N, 2), dtype=np.float64)

def at(frame):
    return int(frame / FPS * SR)

def add(sig, start, gain=1.0, pan=0.0):
    s = int(start)
    if s >= N:
        return
    e = min(N, s + len(sig))
    lg = gain * np.cos((pan + 1) * np.pi / 4)
    rg = gain * np.sin((pan + 1) * np.pi / 4)
    mix[s:e, 0] += sig[: e - s] * lg
    mix[s:e, 1] += sig[: e - s] * rg

def env_exp(n, tau):
    t = np.arange(n) / SR
    return np.exp(-t / tau)

def ping(freq, dur=0.25, tau=0.05, gain=0.5):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return np.sin(2 * np.pi * freq * t) * env_exp(n, tau) * gain

def tick(freq=1800.0, gain=0.35):
    n = int(0.05 * SR)
    t = np.arange(n) / SR
    click = (rng.standard_normal(n) * env_exp(n, 0.004)) * 0.6
    blip = np.sin(2 * np.pi * freq * t) * env_exp(n, 0.012)
    return (click + blip) * gain

def thump(freq=80.0, dur=0.3, tau=0.07, gain=0.8):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = freq * np.exp(-t * 6) + freq * 0.55
    ph = np.cumsum(2 * np.pi * f / SR)
    return np.sin(ph) * env_exp(n, tau) * gain

def metallic(freq=2200.0, dur=0.12, gain=0.3):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = (np.sin(2 * np.pi * freq * t) + 0.6 * np.sin(2 * np.pi * freq * 1.51 * t)
         + 0.3 * np.sin(2 * np.pi * freq * 2.32 * t)) * env_exp(n, 0.025)
    return s * gain

def noise_burst(dur, lo, hi, gain=0.4, sweep=None):
    n = int(dur * SR)
    x = rng.standard_normal(n)
    if sweep:
        # crude swept bandpass via two filtered halves crossfaded
        sos1 = butter(2, [lo, (lo + hi) / 2], btype="band", fs=SR, output="sos")
        sos2 = butter(2, [(lo + hi) / 2, hi], btype="band", fs=SR, output="sos")
        a = sosfilt(sos1, x); b = sosfilt(sos2, x)
        w = np.linspace(0, 1, n)[:, None] if sweep == "up" else np.linspace(1, 0, n)[:, None]
        y = a * (1 - w[:, 0]) + b * w[:, 0]
    else:
        sos = butter(2, [lo, hi], btype="band", fs=SR, output="sos")
        y = sosfilt(sos, x)
    y *= np.sin(np.linspace(0, np.pi, n)) ** 2
    peak = np.max(np.abs(y)) + 1e-9
    return y / peak * gain

def sweep_tone(f0, f1, dur=0.45, gain=0.22):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = f0 * (f1 / f0) ** (t / dur)
    ph = np.cumsum(2 * np.pi * f / SR)
    return np.sin(ph) * (np.sin(np.linspace(0, np.pi, n)) ** 1.5) * gain

# ---- ambience: 60 Hz transformer hum, S01-S04 region, fades out by ~14s ----
t_all = np.arange(N) / SR
hum = (np.sin(2 * np.pi * 60 * t_all) + 0.35 * np.sin(2 * np.pi * 120 * t_all)
       + 0.12 * np.sin(2 * np.pi * 180 * t_all)) * 0.05
hum_env = np.clip(1.0 - (t_all - 12.0) / 2.0, 0, 1) * np.clip(t_all / 0.4, 0, 1)
mix[:, 0] += hum * hum_env
mix[:, 1] += hum * hum_env

F = lambda fr: at(fr)

# S01 (0): tick-pair +12/+24, breaker latch +52
add(tick(1900, 0.30), F(12), pan=-0.1)
add(tick(1900, 0.30), F(24), pan=0.1)
add(thump(85, 0.35, 0.08, 0.85), F(52))
add(metallic(2400, 0.15, 0.32), F(52))
add(noise_burst(0.06, 800, 5000, 0.25), F(52))

# S02 (105): slider whoosh +0, lock chime +60 (short UI pings, an effect)
add(noise_burst(0.55, 300, 3200, 0.34, sweep="up"), F(105))
add(ping(1568, 0.22, 0.045, 0.30), F(165))
add(ping(2093, 0.28, 0.055, 0.26), F(169))

# S03 (195): rapid data ticks +10..+36, gate thud +40, launch chime +64
for i, fr in enumerate(range(205, 232, 3)):
    add(tick(2100 + (i % 3) * 140, 0.20), F(fr), pan=-0.25 + 0.06 * i)
add(thump(140, 0.22, 0.05, 0.55), F(235))
add(ping(1047, 0.16, 0.04, 0.28), F(259))
add(ping(1568, 0.24, 0.05, 0.28), F(263))

# S04 (315): alert double-ping +42 (fifth chord +92 DROPPED - music)
add(ping(1245, 0.18, 0.04, 0.36), F(357))
add(ping(1245, 0.22, 0.045, 0.36), F(361))

# S05 (420): deflection ping +42, intake snap +74, soft bass punctuation at FEASIBLE 504
add(ping(2637, 0.3, 0.06, 0.30), F(462))
add(ping(3951, 0.2, 0.04, 0.12), F(462))
add(noise_burst(0.07, 2400, 6000, 0.4), F(494))
add(tick(1500, 0.3), F(494))
add(thump(58, 0.4, 0.1, 0.6), F(504))

# S06 (555): no cues in plan - silence over the bed

# S07 (660): gate ticks +14/+30/+46 ascending, authorization latch +108 (hero effect)
add(tick(1200, 0.32), F(674))
add(tick(1500, 0.32), F(690))
add(tick(1800, 0.34), F(706))
add(thump(68, 0.45, 0.11, 0.95), F(768))
add(metallic(1900, 0.2, 0.4), F(768))
add(metallic(2600, 0.14, 0.25), F(772))
add(noise_burst(0.05, 1000, 6000, 0.3), F(768))

# S08 (825): muted deflection impacts +26 (+34 echo), pressurized lock +54 (hiss + clunk)
add(thump(110, 0.2, 0.05, 0.6), F(851))
add(thump(95, 0.2, 0.05, 0.45), F(859))
add(noise_burst(0.28, 4000, 10000, 0.22), F(879))
add(thump(75, 0.3, 0.07, 0.7), F(887))
add(metallic(2100, 0.16, 0.3), F(887))

# S09 (960): telemetry chirp +24, sweep-to-lock +88 (COMPLETED hit)
chirp = sweep_tone(2400, 3300, 0.12, 0.20)
add(chirp, F(984))
add(sweep_tone(600, 1800, 0.45, 0.20), F(1025))
add(tick(1700, 0.34), F(1048))
add(thump(62, 0.4, 0.1, 0.65), F(1048))

# S10 (1095): four cryptographic latch clicks +18/+48/+78/+108
for i, fr in enumerate([1113, 1143, 1173, 1203]):
    add(metallic(2200 + i * 130, 0.13, 0.34), F(fr), pan=-0.15 + 0.1 * i)
    add(tick(1300, 0.22), F(fr))

# S11 (1230), S12 (1320): no effects - the bed's decay closes the film

peak = np.max(np.abs(mix))
mix = mix / peak * 0.85
import wave
with wave.open("fc-sfx.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
print("fc-sfx.wav written, peak-normalised 0.85, dur", DUR)
