import math
import os
import random
import struct
import wave

SAMPLE_RATE = 44100
DURATION = 60.0
NUM_SAMPLES = int(SAMPLE_RATE * DURATION)


def note_freq(midi: float) -> float:
    return 440.0 * (2.0 ** ((midi - 69.0) / 12.0))


def add_piano_note(buf_l, buf_r, start_s: float, dur_s: float, midi: float, amp: float, pan: float = 0.0):
    freq = note_freq(midi)
    start_i = int(start_s * SAMPLE_RATE)
    end_i = min(NUM_SAMPLES, int((start_s + dur_s) * SAMPLE_RATE))
    if start_i >= NUM_SAMPLES or end_i <= start_i:
        return
    gain_l = amp * math.sqrt(max(0.0, 0.5 - 0.5 * pan))
    gain_r = amp * math.sqrt(max(0.0, 0.5 + 0.5 * pan))
    attack = int(0.012 * SAMPLE_RATE)
    for i in range(start_i, end_i):
        t = (i - start_i) / SAMPLE_RATE
        # Soft felt piano envelope
        if i - start_i < attack:
            env = (i - start_i) / max(1, attack)
        else:
            env = math.exp(-t * 1.15) * (1.0 - 0.15 * math.exp(-t * 8.0))
        # Fade out last 80ms
        rem = (end_i - i) / SAMPLE_RATE
        if rem < 0.08:
            env *= rem / 0.08
        # Warm harmonics (felt piano: strong fundamental, gentle 2nd & 3rd)
        w = 2.0 * math.pi * freq * t
        sig = (
            1.00 * math.sin(w)
            + 0.34 * math.sin(2.0 * w) * math.exp(-t * 1.4)
            + 0.12 * math.sin(3.0 * w) * math.exp(-t * 2.5)
            + 0.04 * math.sin(4.0 * w) * math.exp(-t * 3.8)
        )
        val = sig * env
        buf_l[i] += val * gain_l
        buf_r[i] += val * gain_r


def add_cello_pad(buf_l, buf_r, start_s: float, dur_s: float, midi: float, amp: float, pan: float = 0.0, attack_s: float = 1.0, release_s: float = 1.2):
    freq = note_freq(midi)
    start_i = int(start_s * SAMPLE_RATE)
    end_i = min(NUM_SAMPLES, int((start_s + dur_s) * SAMPLE_RATE))
    if start_i >= NUM_SAMPLES or end_i <= start_i:
        return
    gain_l = amp * math.sqrt(max(0.0, 0.5 - 0.5 * pan))
    gain_r = amp * math.sqrt(max(0.0, 0.5 + 0.5 * pan))
    for i in range(start_i, end_i):
        t = (i - start_i) / SAMPLE_RATE
        rem = (end_i - i) / SAMPLE_RATE
        env = 1.0
        if t < attack_s:
            env *= 0.5 - 0.5 * math.cos(math.pi * t / max(0.001, attack_s))
        if rem < release_s:
            env *= 0.5 - 0.5 * math.cos(math.pi * rem / max(0.001, release_s))
        # Subtle warm vibrato
        vib = 1.0 + 0.0032 * math.sin(2.0 * math.pi * 4.6 * t) * min(1.0, t / 0.8)
        w = 2.0 * math.pi * freq * vib * t
        sig = (
            0.85 * math.sin(w)
            + 0.36 * math.sin(2.0 * w + 0.2)
            + 0.16 * math.sin(3.0 * w + 0.5)
            + 0.06 * math.sin(4.0 * w)
        )
        val = sig * env
        buf_l[i] += val * gain_l
        buf_r[i] += val * gain_r


def add_sub_impact(buf_l, buf_r, start_s: float, amp: float = 0.62, dur_s: float = 2.4):
    """Deep cinematic boom + ink-splash breath at 17.0s"""
    start_i = int(start_s * SAMPLE_RATE)
    end_i = min(NUM_SAMPLES, int((start_s + dur_s) * SAMPLE_RATE))
    rng = random.Random(1700)
    lp = 0.0
    for i in range(start_i, end_i):
        t = (i - start_i) / SAMPLE_RATE
        # Pitch drop from 92Hz to 38Hz
        f_inst = 38.0 + 54.0 * math.exp(-t * 9.0)
        phase = 2.0 * math.pi * (38.0 * t + (54.0 / 9.0) * (1.0 - math.exp(-t * 9.0)))
        env = (1.0 - math.exp(-t * 220.0)) * math.exp(-t * 1.85)
        sub = math.sin(phase) * env
        # Low-passed thump noise
        n = rng.uniform(-1.0, 1.0)
        lp = lp * 0.92 + n * 0.08
        noise_env = math.exp(-t * 10.0)
        val = (sub * 0.88 + lp * noise_env * 0.45) * amp
        buf_l[i] += val
        buf_r[i] += val


def add_soft_whoosh(buf_l, buf_r, start_s: float, dur_s: float = 0.65, amp: float = 0.07, pan: float = 0.0):
    """Subtle paper/wind transition sound"""
    start_i = int(start_s * SAMPLE_RATE)
    end_i = min(NUM_SAMPLES, int((start_s + dur_s) * SAMPLE_RATE))
    rng = random.Random(int(start_s * 1000))
    lp = 0.0
    hp = 0.0
    prev = 0.0
    gain_l = amp * math.sqrt(max(0.0, 0.5 - 0.5 * pan))
    gain_r = amp * math.sqrt(max(0.0, 0.5 + 0.5 * pan))
    for i in range(start_i, end_i):
        t = (i - start_i) / SAMPLE_RATE
        p = t / max(0.001, dur_s)
        env = math.sin(math.pi * p) ** 1.6
        n = rng.uniform(-1.0, 1.0)
        # Band-pass-like paper rustle
        lp = lp * 0.86 + n * 0.14
        hp = 0.94 * (hp + lp - prev)
        prev = lp
        val = hp * env
        buf_l[i] += val * gain_l
        buf_r[i] += val * gain_r


def add_bell_chime(buf_l, buf_r, start_s: float, midi: float = 74.0, amp: float = 0.14):
    """Gentle resonant chime for secondary highlight (29.0s) or ending"""
    freq = note_freq(midi)
    dur_s = 2.8
    start_i = int(start_s * SAMPLE_RATE)
    end_i = min(NUM_SAMPLES, int((start_s + dur_s) * SAMPLE_RATE))
    for i in range(start_i, end_i):
        t = (i - start_i) / SAMPLE_RATE
        env = (1.0 - math.exp(-t * 140.0)) * math.exp(-t * 1.4)
        w = 2.0 * math.pi * freq * t
        sig = 0.75 * math.sin(w) + 0.25 * math.sin(2.0 * w) * math.exp(-t * 2.0) + 0.1 * math.sin(3.01 * w) * math.exp(-t * 3.5)
        val = sig * env * amp
        buf_l[i] += val * 0.95
        buf_r[i] += val * 1.05


def apply_reverb(buf_l, buf_r):
    """Simple stereo multi-tap reverb for warm documentary hall ambience"""
    taps = [
        (int(0.043 * SAMPLE_RATE), 0.22),
        (int(0.089 * SAMPLE_RATE), 0.16),
        (int(0.149 * SAMPLE_RATE), 0.11),
        (int(0.227 * SAMPLE_RATE), 0.07),
    ]
    out_l = list(buf_l)
    out_r = list(buf_r)
    for idx, (d, g) in enumerate(taps):
        for i in range(d, NUM_SAMPLES):
            if idx % 2 == 0:
                out_l[i] += buf_r[i - d] * g
                out_r[i] += buf_l[i - d] * g
            else:
                out_l[i] += buf_l[i - d] * g
                out_r[i] += buf_r[i - d] * g
    return out_l, out_r


def main():
    music_l = [0.0] * NUM_SAMPLES
    music_r = [0.0] * NUM_SAMPLES
    sfx_l = [0.0] * NUM_SAMPLES
    sfx_r = [0.0] * NUM_SAMPLES

    # ==========================================================
    # 1. HOOK SECTION (0.0s - 16.4s): Intimate, sparse D-minor felt piano
    # ==========================================================
    # Gentle low cello drone building tension
    add_cello_pad(music_l, music_r, 0.2, 16.2, 38, 0.075, pan=-0.15, attack_s=2.5, release_s=0.4)  # D2
    add_cello_pad(music_l, music_r, 6.5, 9.9, 45, 0.055, pan=0.2, attack_s=2.0, release_s=0.4)    # A2
    add_cello_pad(music_l, music_r, 12.5, 3.9, 50, 0.065, pan=0.0, attack_s=1.2, release_s=0.3)   # D3

    # Sparse contemplative piano motif
    hook_notes = [
        (0.4, 3.4, 62, 0.15, -0.1),  # D4
        (1.6, 3.0, 65, 0.13, 0.15),  # F4
        (3.5, 3.2, 64, 0.14, -0.15), # E4
        (4.8, 2.8, 69, 0.12, 0.2),   # A4
        (6.5, 3.2, 62, 0.15, -0.1),  # D4
        (7.9, 2.8, 67, 0.13, 0.1),   # G4
        (9.5, 3.2, 65, 0.15, -0.2),  # F4
        (10.8, 2.6, 64, 0.13, 0.15), # E4
        (12.5, 3.6, 62, 0.16, 0.0),  # D4
        (13.6, 2.6, 65, 0.15, 0.1),  # F4
        (14.7, 1.7, 69, 0.17, -0.1), # A4 (builds up to breath)
        (15.6, 0.85, 70, 0.16, 0.05),# Bb4 (suspended tension)
    ]
    for st, dur, m, amp, pan in hook_notes:
        add_piano_note(music_l, music_r, st, dur, m, amp, pan)

    # ==========================================================
    # 2. CLIMAX DROP AT 17.0s (17.0s - 20.5s): Warm expansive Dm -> Bbmaj7
    # ==========================================================
    # Deep cello + warm strings swell right at 17.00s
    add_cello_pad(music_l, music_r, 17.0, 7.5, 38, 0.15, pan=-0.2, attack_s=0.12, release_s=1.5)  # D2
    add_cello_pad(music_l, music_r, 17.0, 7.5, 50, 0.11, pan=0.2, attack_s=0.18, release_s=1.5)   # D3
    add_cello_pad(music_l, music_r, 17.0, 7.5, 57, 0.09, pan=-0.1, attack_s=0.25, release_s=1.5)  # A3
    add_cello_pad(music_l, music_r, 17.6, 6.8, 62, 0.075, pan=0.15, attack_s=0.8, release_s=1.5)  # D4

    add_piano_note(music_l, music_r, 17.0, 5.0, 50, 0.22, -0.2)  # D3
    add_piano_note(music_l, music_r, 17.0, 5.0, 62, 0.20, 0.0)   # D4
    add_piano_note(music_l, music_r, 17.0, 5.0, 69, 0.18, 0.2)   # A4
    add_piano_note(music_l, music_r, 18.4, 3.8, 72, 0.14, 0.1)   # C5
    add_piano_note(music_l, music_r, 19.6, 3.2, 69, 0.12, -0.1)  # A4

    # ==========================================================
    # 3. BODY (20.5s - 44.0s): Documentary narrative progression (Bb -> F -> C -> Dm)
    # ==========================================================
    chords = [
        (20.5, 8.5, [46, 53, 58, 62]),  # Bbmaj7 (1991 Tokyo)
        (29.0, 9.5, [41, 53, 57, 60]),  # Fmaj7 (Precautionary saving, warm clarity)
        (38.5, 6.0, [48, 55, 60, 64]),  # C (Insight)
    ]
    for st, dur, notes in chords:
        for idx, m in enumerate(notes):
            pan = -0.25 + 0.16 * idx
            add_cello_pad(music_l, music_r, st, dur, m, 0.075 if idx == 0 else 0.055, pan=pan, attack_s=1.0, release_s=1.5)

    body_melody = [
        # 1991 Tokyo
        (20.8, 3.2, 65, 0.14, -0.1),
        (22.2, 2.8, 62, 0.12, 0.15),
        (23.8, 3.0, 69, 0.13, -0.1),
        (25.2, 3.0, 67, 0.13, 0.1),
        (26.8, 3.2, 65, 0.14, -0.15),
        # 29.0s Secondary highlight: Precautionary Saving
        (29.0, 4.2, 69, 0.18, 0.0),
        (29.0, 4.2, 57, 0.16, -0.2),
        (30.6, 3.0, 72, 0.14, 0.2),
        (32.2, 3.2, 69, 0.13, -0.1),
        (34.0, 3.2, 67, 0.13, 0.1),
        (35.6, 3.2, 65, 0.14, -0.1),
        (37.2, 2.8, 64, 0.12, 0.15),
        # 38.5s Insight
        (38.8, 3.6, 67, 0.15, 0.0),
        (40.4, 3.2, 72, 0.14, 0.15),
        (42.0, 3.4, 69, 0.13, -0.15),
    ]
    for st, dur, m, amp, pan in body_melody:
        add_piano_note(music_l, music_r, st, dur, m, amp, pan)

    # ==========================================================
    # 4. RESOLUTION (44.0s - 60.0s): Warm F major / D minor9 peace & natural fade
    # ==========================================================
    add_cello_pad(music_l, music_r, 44.0, 9.5, 41, 0.085, pan=-0.15, attack_s=1.5, release_s=2.5)  # F2
    add_cello_pad(music_l, music_r, 44.0, 9.5, 53, 0.06, pan=0.15, attack_s=1.5, release_s=2.5)    # F3
    add_cello_pad(music_l, music_r, 49.0, 10.5, 45, 0.06, pan=0.0, attack_s=1.5, release_s=3.5)    # A2
    add_cello_pad(music_l, music_r, 52.0, 7.8, 50, 0.065, pan=-0.1, attack_s=1.2, release_s=3.5)   # D3

    outro_melody = [
        (44.4, 3.6, 65, 0.14, -0.1),
        (46.2, 3.2, 69, 0.13, 0.1),
        (47.8, 3.2, 72, 0.12, 0.2),
        # 49.0s Redefine anchor word
        (49.2, 4.5, 74, 0.15, 0.0),  # D5
        (51.0, 4.0, 69, 0.13, -0.15),
        (53.0, 4.2, 65, 0.12, 0.1),
        (55.0, 4.8, 69, 0.13, 0.0),
        (55.0, 4.8, 57, 0.12, -0.2),
        (56.8, 3.2, 62, 0.11, 0.05),
    ]
    for st, dur, m, amp, pan in outro_melody:
        add_piano_note(music_l, music_r, st, dur, m, amp, pan)

    # Apply reverb to music BEFORE carving the exact 16.5-16.9s breath silence
    music_l, music_r = apply_reverb(music_l, music_r)

    # Carve exact breath/silence window at 16.45s - 16.95s so 17.00s drop hits cleanly
    for i in range(int(16.25 * SAMPLE_RATE), int(17.02 * SAMPLE_RATE)):
        t = i / SAMPLE_RATE
        if 16.25 <= t < 16.52:
            # Smooth fade down to near silence (0.04)
            p = (t - 16.25) / 0.27
            g = 1.0 - 0.96 * (0.5 - 0.5 * math.cos(math.pi * p))
        elif 16.52 <= t < 16.96:
            g = 0.035
        elif 16.96 <= t < 17.02:
            p = (t - 16.96) / 0.06
            g = 0.035 + 0.965 * p
        else:
            g = 1.0
        music_l[i] *= g
        music_r[i] *= g

    # ==========================================================
    # 5. AMBIENCE & CLEAN SFX (subtle paper/wind + 7 key hits)
    # ==========================================================
    # Subtle continuous room/paper ambience
    rng = random.Random(42)
    lp_a = 0.0
    for i in range(NUM_SAMPLES):
        t = i / SAMPLE_RATE
        n = rng.uniform(-1.0, 1.0)
        lp_a = lp_a * 0.96 + n * 0.04
        # Very soft warm air noise, ducks slightly during 16.5-16.95 breath
        amb = 0.008
        if 16.5 <= t <= 16.95:
            amb = 0.003
        if t < 1.0:
            amb *= t
        elif t > 58.0:
            amb *= max(0.0, (60.0 - t) / 2.0)
        sfx_l[i] += lp_a * amb
        sfx_r[i] += lp_a * amb

    # 1) 17.00s Climax low impact boom
    add_sub_impact(sfx_l, sfx_r, 17.0, amp=0.58, dur_s=2.4)
    # 2) Key transitions: soft paper/wind brush
    add_soft_whoosh(sfx_l, sfx_r, 3.3, dur_s=0.55, amp=0.055, pan=-0.2)
    add_soft_whoosh(sfx_l, sfx_r, 9.3, dur_s=0.55, amp=0.055, pan=0.2)
    add_soft_whoosh(sfx_l, sfx_r, 20.0, dur_s=0.70, amp=0.06, pan=0.0)
    add_soft_whoosh(sfx_l, sfx_r, 38.3, dur_s=0.65, amp=0.05, pan=-0.15)
    # 3) 29.0s Secondary reveal: soft chime + gentle low pulse
    add_bell_chime(sfx_l, sfx_r, 29.0, midi=74, amp=0.13)
    add_sub_impact(sfx_l, sfx_r, 29.0, amp=0.18, dur_s=1.2)
    # 4) 49.0s Ending redefinition chime
    add_bell_chime(sfx_l, sfx_r, 49.0, midi=69, amp=0.12)

    # ==========================================================
    # 6. MIX, MASTER & NATURAL FADE OUT (57.5s - 60.0s)
    # ==========================================================
    out_path = os.path.join(os.path.dirname(__file__), "..", "public", "audio", "soundtrack.wav")
    os.makedirs(os.path.dirname(out_path), exist_ok=True)

    pcm = bytearray()
    for i in range(NUM_SAMPLES):
        t = i / SAMPLE_RATE
        master_fade = 1.0
        if t < 0.35:
            master_fade = t / 0.35
        elif t > 57.2:
            p = max(0.0, (60.0 - t) / 2.8)
            master_fade = 0.5 - 0.5 * math.cos(math.pi * p)

        l = (music_l[i] * 0.85 + sfx_l[i]) * master_fade
        r = (music_r[i] * 0.85 + sfx_r[i]) * master_fade
        # Soft limiter
        l = math.tanh(l * 1.15) * 0.92
        r = math.tanh(r * 1.15) * 0.92
        pcm += struct.pack("<hh", int(l * 32767), int(r * 32767))

    with wave.open(out_path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(pcm)

    print(f"Generated {out_path} ({DURATION}s, 44.1kHz stereo)")


if __name__ == "__main__":
    main()
