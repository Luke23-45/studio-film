#!/usr/bin/env python3
"""RobotNet SFX-only programme — built strictly from ROBOTNET-SCREENPLAN.md (v1.2) §3 audio
cues, locked to the BUILT shot boundaries in RobotFilm.tsx:
S01 0, S02 105, S03 210, S04 330, S05 435, S06 570, S07 675, S08 825, S09 960,
S10 1095, S11 1230, S12 1320 (1440f).
Transient/foley cues only. NO pads, NO cold A-minor bed, NO sub-pulse groove (the old
score's musical layer — founder ordered it removed; the supplied track is the only music).
Conversions: S05 'confirmation chord' +78f -> confirmation ping pair. S06 'analog swell'
-> soft left air-sweep (an effect). S12 'warm harmonic chord' -> dropped; the bed's own
decay closes the film. S02 and S11 have no audio cues in the plan -> silence, as written.
"""
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
DUR = 48.0
N = int(SR * DUR)
FPS = 30.0
rng = np.random.default_rng(31)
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

def servo_whine(dur=1.6, gain=0.055):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = 2300 + 700 * np.sin(np.pi * t / dur) ** 2
    ph = np.cumsum(2 * np.pi * f / SR)
    s = np.sin(ph) + 0.4 * np.sin(2 * ph)
    return s * (np.sin(np.linspace(0, np.pi, n)) ** 1.5) * gain

def tone(freq=196.0, dur=0.5, gain=0.3):
    n = int(dur * SR)
    t = np.arange(n) / SR
    env = np.clip(t / 0.03, 0, 1) * np.exp(-t / 0.22)
    return np.sin(2 * np.pi * freq * t) * env * gain

F = lambda fr: at(fr)

# S01 (0): servo whine 0:00, vision shutter snap +14, electromagnetic brake lock +52
add(servo_whine(), F(0))
add(noise_burst(0.045, 2000, 8000, 0.42), F(14))
add(tick(2400, 0.3), F(14))
add(thump(82, 0.35, 0.08, 0.85), F(52))
add(metallic(1500, 0.18, 0.38), F(52))

# S02 (105): no cue in plan — silence

# S03 (210): slider whisper +0, three optical alignment pings +34/+46/+58
add(noise_burst(0.7, 900, 3000, 0.20, sweep="up"), F(210))
for i, fr in enumerate((244, 256, 268)):
    add(ping(1760 + i * 220, 0.2, 0.045, 0.28), F(fr))

# S04 (330): five sequential clicks approach..inspect (+6..+34), contract unfold snap +42
for i, fr in enumerate((336, 343, 350, 357, 364)):
    add(tick(1300 + i * 90, 0.30), F(fr), pan=-0.2 + 0.1 * i)
add(noise_burst(0.09, 1500, 5500, 0.4), F(372))
add(metallic(2050, 0.12, 0.3), F(372))

# S05 (435): rapid fault-injection stress ticks +8..+56, confirmation pings +78 (chord converted)
for i, fr in enumerate(range(443, 492, 4)):
    add(tick(2300 - (i % 4) * 160, 0.20), F(fr), pan=-0.25 + 0.05 * i)
add(ping(1568, 0.22, 0.05, 0.32), F(513))
add(ping(2093, 0.28, 0.055, 0.26), F(517))

# S06 (570): soft left air-sweep (swell converted), hard stop/clamp ping +44
add(noise_burst(1.1, 500, 2400, 0.16, sweep="up"), F(576), pan=-0.55)
add(metallic(2600, 0.14, 0.4), F(614))
add(thump(120, 0.18, 0.045, 0.55), F(614))

# S07 (675): retry click +14, halt tone +48, operator resume latch +104
add(metallic(1700, 0.1, 0.34), F(689))
add(tick(1200, 0.26), F(689))
add(tone(196, 0.55, 0.32), F(723))
add(thump(74, 0.4, 0.09, 0.9), F(779))
add(metallic(1900, 0.18, 0.38), F(779))
add(noise_burst(0.05, 1000, 6000, 0.28), F(779))

# S08 (825): disconnect blip +26, deterministic local heartbeat +30..+135 (soft, steady)
add(ping(880, 0.14, 0.035, 0.26), F(851), pan=0.3)
add(ping(587, 0.16, 0.04, 0.22), F(855), pan=0.3)
for fr in range(855, 961, 15):
    add(thump(56, 0.22, 0.055, 0.30), F(fr))

# S09 (960): trace step pings ascending +10..+44, diagnostic sonar ping +54
for i, fr in enumerate((970, 978, 986, 994, 1002)):
    add(ping(1180 + i * 130, 0.16, 0.04, 0.24), F(fr), pan=-0.15 + 0.08 * i)
add(ping(1047, 0.5, 0.16, 0.30), F(1014))
add(ping(2094, 0.4, 0.13, 0.10), F(1014))

# S10 (1095): four progressive precision gate clicks ascending +20/+48/+76/+104
for i, fr in enumerate((1115, 1143, 1171, 1199)):
    add(metallic(1500 + i * 220, 0.11, 0.36), F(fr), pan=-0.15 + 0.1 * i)
    add(tick(1250 + i * 150, 0.24), F(fr))

# S11 (1230): no cue — silence. S12 (1320): chord dropped — the bed's decay closes.

peak = np.max(np.abs(mix))
mix = mix / peak * 0.85
import wave
with wave.open("rn-sfx.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
print("rn-sfx.wav written, peak-normalised 0.85, dur", DUR)
