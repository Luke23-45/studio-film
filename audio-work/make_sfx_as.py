#!/usr/bin/env python3
"""Agent Studio SFX-only programme — built strictly from AGENT-STUDIO-SCREENPLAN.md (v2.2) §3
audio cues, locked to the BUILT shot boundaries in Film22.tsx:
S01 0, S02 90, S03 180, S04 285, S05 390, S06 540, S07 645, S08 765, S09 870,
S10 1050, S11 1296, S12 1386 (DUR22 = 1506f).
Transient/foley cues only. NO pads, NO sub-pulse groove, NO chords (the old score's musical
layer — founder ordered it removed; the Open Layout bed is the only music).
Musical cues in the plan converted/dropped:
  S08 'beat build' -> a short rising air-sweep into the Publish impact (an effect).
  S10 'warm chord resolves on Approve' +112f -> tactile latch + confirmation ping.
  S12 'final harmonic chord sustain' -> dropped; the bed's fade closes the film.
S11 has no audio cue in the plan -> silence in this layer, as written.
"""
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
DUR = 50.219
N = int(SR * DUR)
FPS = 30.0
rng = np.random.default_rng(23)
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

def key_click(gain=0.16):
    n = int(0.035 * SR)
    x = rng.standard_normal(n) * env_exp(n, 0.006)
    sos = butter(2, [1800, 7000], btype="band", fs=SR, output="sos")
    return sosfilt(sos, x) * gain * 3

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
        sos1 = butter(2, [lo, (lo + hi) / 2], btype="band", fs=SR, output="sos")
        sos2 = butter(2, [(lo + hi) / 2, hi], btype="band", fs=SR, output="sos")
        a = sosfilt(sos1, x); b = sosfilt(sos2, x)
        w = np.linspace(0, 1, n) if sweep == "up" else np.linspace(1, 0, n)
        y = a * (1 - w) + b * w
    else:
        sos = butter(2, [lo, hi], btype="band", fs=SR, output="sos")
        y = sosfilt(sos, x)
    y *= np.sin(np.linspace(0, np.pi, n)) ** 2
    peak = np.max(np.abs(y)) + 1e-9
    return y / peak * gain

def pop(freq=900.0, gain=0.4):
    n = int(0.07 * SR)
    t = np.arange(n) / SR
    f = freq * (1 + 0.8 * np.exp(-t * 90))
    ph = np.cumsum(2 * np.pi * f / SR)
    return np.sin(ph) * env_exp(n, 0.016) * gain

F = lambda fr: at(fr)

# S01 (0): deep sub-pulse 0:00, ticks +14/+26/+38, heavy tactile latch +42
add(thump(52, 0.5, 0.13, 0.85), F(0))
for fr in (14, 26, 38):
    add(tick(2000, 0.32), F(fr))
add(thump(78, 0.4, 0.09, 0.9), F(42))
add(metallic(2300, 0.16, 0.34), F(42))
add(noise_burst(0.05, 900, 5500, 0.26), F(42))

# S02 (90): rising filter sweep +0..+60, clean electronic kick +64
add(noise_burst(2.0, 300, 3600, 0.30, sweep="up"), F(90))
add(thump(120, 0.28, 0.06, 0.75), F(154))
add(tick(1600, 0.26), F(154))

# S03 (180): rapid soft key clicks +28..+70, confirmation tone +88
for i, fr in enumerate(range(208, 251, 4)):
    add(key_click(0.13 + 0.03 * (i % 3)), F(fr), pan=-0.1 + 0.02 * i)
add(ping(1319, 0.22, 0.05, 0.30), F(268))
add(ping(1976, 0.26, 0.055, 0.22), F(272))

# S04 (285): selector tap +36, metallic vault lock +68
add(tick(1500, 0.36), F(321))
add(noise_burst(0.04, 1200, 5000, 0.22), F(321))
add(thump(70, 0.35, 0.08, 0.8), F(353))
add(metallic(1750, 0.22, 0.4), F(353))
add(metallic(2480, 0.14, 0.24), F(357))

# S05 (390): three status pops (READY) +18/+30/+42, match ping +54, mute thud +84 (ACL refusal)
for fr in (408, 420, 432):
    add(pop(880, 0.42), F(fr))
add(ping(2093, 0.24, 0.05, 0.32), F(444))
add(thump(105, 0.3, 0.07, 0.7), F(474))
add(noise_burst(0.06, 500, 2000, 0.2), F(474))

# S06 (540): three mechanical toggle clicks +26/+44/+62
for fr in (566, 584, 602):
    add(metallic(1450, 0.09, 0.36), F(fr))
    add(tick(1100, 0.28), F(fr))
    add(noise_burst(0.03, 1500, 4500, 0.18), F(fr))

# S07 (645): typing flutter left +10..+44, three ascending confirmation pings right +52/+66/+80
for i, fr in enumerate(range(655, 690, 3)):
    add(key_click(0.12), F(fr), pan=-0.55)
for i, (fr, fq) in enumerate([(697, 1319), (711, 1568), (725, 1976)]):
    add(ping(fq, 0.24, 0.05, 0.30), F(fr), pan=0.55)

# S08 (765): air-sweep build +34..+48, resonant percussive impact on Publish click +48
add(noise_burst(0.47, 500, 2800, 0.20, sweep="up"), F(799))
add(thump(88, 0.45, 0.1, 0.95), F(813))
add(metallic(2100, 0.18, 0.36), F(813))
add(tick(1700, 0.3), F(813))

# S09 (870): four spatial whooshes on fan-out +14/+26/+38/+50 (pan L->R), WhatsApp ticks +72/+88
for i, fr in enumerate((884, 896, 908, 920)):
    add(noise_burst(0.32, 700, 3400, 0.30, sweep="up"), F(fr), pan=-0.6 + 0.4 * i)
add(tick(2200, 0.30), F(942), pan=0.2)   # receive
add(tick(1750, 0.30), F(958), pan=0.35)  # send

# S10 (1050): tension (sparse by design), step-up ping +88, Approve latch +112 (chord dropped)
add(ping(1568, 0.2, 0.045, 0.34), F(1138))
add(ping(2349, 0.24, 0.05, 0.26), F(1142))
add(thump(72, 0.4, 0.09, 0.9), F(1162))
add(metallic(1950, 0.18, 0.36), F(1162))
add(ping(1760, 0.3, 0.06, 0.28), F(1168))

# S11 (1296): no cue in plan — silence over the bed
# S12 (1386): chord dropped — the bed's fade closes the film

peak = np.max(np.abs(mix))
mix = mix / peak * 0.85
import wave
with wave.open("as-sfx.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
print("as-sfx.wav written, peak-normalised 0.85, dur", DUR)
