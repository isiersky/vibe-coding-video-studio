import math
import wave
import random
from array import array

SR = 48000
DUR = 95.5
N = int(SR * DUR)

L = [0.0] * N
R = [0.0] * N

def mix_stereo(i0, val_l, val_r):
    if 0 <= i0 < N:
        L[i0] += val_l
        R[i0] += val_r

def add_pop(t_sec, freq=520.0, amp=0.38, pan=0.5):
    """Crisp Apple/Kurzgesagt style UI bubble pop."""
    i0 = int(t_sec * SR)
    dur = 0.085
    length = int(dur * SR)
    phase = 0.0
    for k in range(length):
        t = k / SR
        u = k / length
        # Fast upward pitch flick
        f = freq * (0.65 + 1.15 * (1.0 - math.exp(-u * 10.0)))
        phase += 2.0 * math.pi * f / SR
        env = min(1.0, t / 0.004) * math.exp(-t * 48.0)
        val = (math.sin(phase) + 0.25 * math.sin(2.0 * phase)) * env * amp
        mix_stereo(i0 + k, val * (1.0 - pan), val * pan)

def add_click(t_sec, freq=1400.0, amp=0.28, pan=0.5):
    """Crisp mechanical UI click."""
    i0 = int(t_sec * SR)
    length = int(0.03 * SR)
    for k in range(length):
        t = k / SR
        env = math.exp(-t * 160.0)
        val = (math.sin(2.0 * math.pi * freq * t) + 0.5 * math.sin(2.0 * math.pi * freq * 2.3 * t)) * env * amp
        mix_stereo(i0 + k, val * (1.0 - pan), val * pan)

def add_whoosh(t_sec, dur=0.42, amp=0.36, rising=True):
    """Smooth stereo-panned airy transition swoosh."""
    random.seed(int(t_sec * 1000) + 7)
    i0 = int(t_sec * SR)
    length = int(dur * SR)
    lp1 = 0.0
    lp2 = 0.0
    phase = 0.0
    for k in range(length):
        u = k / length
        env = math.sin(math.pi * u) ** 1.4
        noise = random.uniform(-1.0, 1.0)
        cutoff = (0.04 + 0.26 * u) if rising else (0.30 - 0.26 * u)
        lp1 += cutoff * (noise - lp1)
        lp2 += (cutoff * 0.5) * (lp1 - lp2)
        band = lp1 - lp2
        f = (180 + 620 * u) if rising else (760 - 540 * u)
        phase += 2.0 * math.pi * f / SR
        val = (band * 2.4 + math.sin(phase) * 0.22) * env * amp
        pan = (0.2 + 0.6 * u) if rising else (0.8 - 0.6 * u)
        mix_stereo(i0 + k, val * (1.0 - pan), val * pan)

def add_chime(t_sec, freq=880.0, dur=0.48, amp=0.30, pan=0.5):
    """Bright glassy tech notification chime."""
    i0 = int(t_sec * SR)
    length = int(dur * SR)
    for k in range(length):
        t = k / SR
        env = min(1.0, t / 0.005) * math.exp(-t * 8.5)
        sig = (
            math.sin(2.0 * math.pi * freq * t)
            + 0.38 * math.sin(2.0 * math.pi * freq * 1.5 * t) * math.exp(-t * 12.0)
            + 0.20 * math.sin(2.0 * math.pi * freq * 2.0 * t) * math.exp(-t * 18.0)
        )
        val = sig * env * amp
        mix_stereo(i0 + k, val * (1.0 - pan), val * pan)

def add_slam(t_sec, amp=0.45):
    """Heavy punchy impact thud when mega-project blocks slam onto desk."""
    random.seed(int(t_sec * 1000) + 19)
    i0 = int(t_sec * SR)
    length = int(0.26 * SR)
    phase = 0.0
    lp = 0.0
    for k in range(length):
        t = k / SR
        f = 155.0 * math.exp(-t * 24.0) + 38.0
        phase += 2.0 * math.pi * f / SR
        sub = math.sin(phase) * math.exp(-t * 14.0)
        noise = random.uniform(-1.0, 1.0)
        lp += 0.25 * (noise - lp)
        punch = lp * math.exp(-t * 45.0) * 0.8
        val = (sub + punch) * amp
        mix_stereo(i0 + k, val, val)

def add_alarm_glitch(t_sec, amp=0.34):
    """Double tech warning beep + brief digital stutter."""
    for offset in (0.0, 0.16):
        i0 = int((t_sec + offset) * SR)
        length = int(0.11 * SR)
        for k in range(length):
            t = k / SR
            env = min(1.0, t / 0.005) * math.exp(-t * 18.0)
            # Slight dissonant warning interval
            sig = 0.65 * math.sin(2.0 * math.pi * 620.0 * t) + 0.35 * math.sin(2.0 * math.pi * 880.0 * t)
            # Bit-chop feel
            if (k // 180) % 2 == 0:
                sig *= 0.85
            val = sig * env * amp
            mix_stereo(i0 + k, val, val)

def add_powerup(t_sec, dur=0.95, amp=0.36):
    """Lush ascending futuristic synth chord + turbine spin-up."""
    i0 = int(t_sec * SR)
    length = int(dur * SR)
    p1 = p2 = p3 = 0.0
    for k in range(length):
        u = k / length
        env = (math.sin(math.pi * u) ** 0.9) * (0.4 + 0.6 * u)
        f1 = 261.63 * (1.0 + 0.5 * u)
        f2 = 392.00 * (1.0 + 0.5 * u)
        f3 = 523.25 * (1.0 + 0.5 * u)
        p1 += 2.0 * math.pi * f1 / SR
        p2 += 2.0 * math.pi * f2 / SR
        p3 += 2.0 * math.pi * f3 / SR
        sig = (math.sin(p1) + 0.7 * math.sin(p2) + 0.55 * math.sin(p3)) / 2.25
        val = sig * env * amp
        mix_stereo(i0 + k, val * (0.65 - 0.2 * u), val * (0.35 + 0.2 * u))

def add_riser_bar(t_sec, dur=0.45, f0=320.0, f1=640.0, amp=0.26, pan=0.6):
    """Smooth rising bar/gauge fill tone."""
    i0 = int(t_sec * SR)
    length = int(dur * SR)
    phase = 0.0
    for k in range(length):
        u = k / length
        f = f0 + (f1 - f0) * (u ** 1.3)
        phase += 2.0 * math.pi * f / SR
        env = math.sin(math.pi * u)
        val = (math.sin(phase) + 0.25 * math.sin(2.0 * phase)) * env * amp
        mix_stereo(i0 + k, val * (1.0 - pan), val * pan)

def build_all_sfx():
    # --- SCENE 1: Intro (0.0 - 7.3s) ---
    add_whoosh(0.15, dur=0.45, amp=0.38, rising=True)
    add_pop(0.75, freq=520, amp=0.38, pan=0.3)     # Left iGPU card
    add_pop(1.05, freq=620, amp=0.38, pan=0.7)     # Right dGPU card
    add_chime(1.35, freq=987.77, amp=0.30, pan=0.5) # VS badge
    add_pop(4.45, freq=680, amp=0.34, pan=0.5)     # Bottom tagline

    # --- SCENE 2: Company Analogy (7.3 - 15.3s) ---
    add_whoosh(7.25, dur=0.42, amp=0.36, rising=True)
    add_pop(9.55, freq=540, amp=0.40, pan=0.5)     # Boss CPU appears
    add_chime(9.75, freq=659.25, amp=0.28, pan=0.6)
    add_pop(12.45, freq=480, amp=0.40, pan=0.5)    # RAM Desk appears
    add_chime(12.65, freq=783.99, amp=0.28, pan=0.5)

    # --- SCENE 3: Solo Studio (15.3 - 30.1s) ---
    add_whoosh(15.25, dur=0.42, amp=0.36, rising=True)
    add_pop(18.75, freq=640, amp=0.38, pan=0.7)    # iGPU mini die
    add_pop(19.10, freq=560, amp=0.35, pan=0.65)   # Easel pops in
    add_pop(23.75, freq=600, amp=0.36, pan=0.25)   # 管全局
    add_pop(24.25, freq=680, amp=0.36, pan=0.25)   # 跑业务
    add_click(24.60, freq=1600, amp=0.25, pan=0.3)
    add_pop(24.95, freq=760, amp=0.36, pan=0.75)   # 兼职画图
    add_click(26.80, freq=1200, amp=0.24, pan=0.6)
    add_click(28.20, freq=1350, amp=0.24, pan=0.5)

    # --- SCENE 4a: Pros (30.1 - 37.3s) ---
    add_whoosh(30.00, dur=0.38, amp=0.32, rising=True)
    add_chime(30.25, freq=783.99, amp=0.32, pan=0.65) # 场地小 -> 轻薄
    add_chime(31.35, freq=880.00, amp=0.32, pan=0.65) # 水电费低 -> 长续航
    add_chime(32.45, freq=1046.5, amp=0.34, pan=0.65) # 成本低 -> 亲民
    add_pop(34.50, freq=740, amp=0.28, pan=0.65)

    # --- SCENE 4b: Mega Project Overload & Lag! (37.3 - 43.25s) ---
    add_slam(37.38, amp=0.48)                      # 3A block slam!
    add_slam(37.65, amp=0.44)                      # 4K block slam!
    add_slam(37.92, amp=0.42)                      # 3D block slam!
    add_alarm_glitch(38.45, amp=0.36)              # Overload warning beep!
    add_alarm_glitch(40.15, amp=0.34)              # Desk 99% full!
    add_alarm_glitch(41.70, amp=0.36)              # 15 FPS lag!

    # --- SCENE 5 & 6: Dedicated GPU Expansion & 120FPS (43.25 - 66.95s) ---
    add_whoosh(43.20, dur=0.45, amp=0.40, rising=True)
    add_powerup(43.45, dur=0.95, amp=0.38)         # Pro studio expands!
    add_pop(49.65, freq=620, amp=0.38, pan=0.65)   # VRAM desk locks in
    add_chime(49.85, freq=880.00, amp=0.32, pan=0.65)
    add_chime(52.80, freq=1046.5, amp=0.30, pan=0.65)
    add_powerup(54.80, dur=0.95, amp=0.36)         # Boss sips coffee + 120 FPS!
    add_click(55.40, freq=1500, amp=0.26, pan=0.35)
    add_chime(61.80, freq=880.00, amp=0.34, pan=0.75)  # 3A 游戏
    add_chime(63.00, freq=987.77, amp=0.34, pan=0.75)  # 4K 剪辑
    add_chime(64.20, freq=1174.66, amp=0.36, pan=0.75) # 3D 建模

    # --- SCENE 7: Physical Costs & Balance Scale (66.95 - 83.85s) ---
    add_whoosh(66.90, dur=0.42, amp=0.36, rising=False)
    add_pop(69.50, freq=460, amp=0.34, pan=0.6)    # 更大工位
    add_riser_bar(69.65, dur=0.48, f0=300, f1=540, amp=0.26, pan=0.65)
    add_pop(70.80, freq=500, amp=0.34, pan=0.6)    # 更高水电
    add_riser_bar(70.95, dur=0.48, f0=340, f1=600, amp=0.26, pan=0.65)
    add_pop(72.10, freq=540, amp=0.34, pan=0.6)    # 更多经费
    add_riser_bar(72.25, dur=0.48, f0=380, f1=660, amp=0.26, pan=0.65)
    add_click(74.10, freq=1300, amp=0.26, pan=0.65)
    add_click(75.85, freq=1300, amp=0.26, pan=0.65)
    add_click(77.65, freq=1300, amp=0.26, pan=0.65)
    add_chime(79.45, freq=783.99, amp=0.32, pan=0.35) # Balance scale

    # --- SCENE 8: Final Decision Cards (83.85 - 95.5s) ---
    add_whoosh(83.80, dur=0.42, amp=0.36, rising=True)
    add_chime(84.05, freq=783.99, amp=0.34, pan=0.3)  # Left iGPU Card
    add_chime(88.50, freq=1046.5, amp=0.36, pan=0.7)  # Right dGPU Card
    add_chime(88.75, freq=1318.5, amp=0.28, pan=0.7)

def write_wav(path):
    buf = array('h')
    for i in range(N):
        l = max(-0.96, min(0.96, L[i]))
        r = max(-0.96, min(0.96, R[i]))
        buf.append(int(l * 32767))
        buf.append(int(r * 32767))
    with wave.open(path, 'wb') as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(buf.tobytes())

if __name__ == '__main__':
    build_all_sfx()
    out = r"C:\Users\19140\.gemini\antigravity\scratch\gpu-explainer-video\sfx_v3.wav"
    write_wav(out)
    print("Generated crisp 45+ SFX track:", out)
