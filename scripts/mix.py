"""scenesin - Zero-Dependency Procedural SFX & Audio Mixer
Mixes data/narration.wav + synchronized procedural SFX (whoosh, pop, tock, slam, sparkle)
into data/mix.wav (24 kHz mono/stereo PCM) using only Python standard library.
Author: Anouar Zeklat (@anouar.co | youtube/@anouarzeklat)

Usage:
  python scripts/mix.py <project>
"""

import json
import math
import random
import struct
import sys
import wave
from pathlib import Path

SR = 24000


def gen_whoosh(dur=0.28):
    n = int(dur * SR)
    out = [0.0] * n
    lp = 0.0
    rng = random.Random(42)
    for i in range(n):
        p = i / max(1, n - 1)
        env = math.sin(math.pi * p) ** 1.8
        alpha = 0.05 + 0.25 * math.sin(math.pi * p)
        white = rng.uniform(-1.0, 1.0)
        lp = lp + alpha * (white - lp)
        out[i] = lp * env * 0.55
    return out


def gen_pop(dur=0.14):
    n = int(dur * SR)
    out = [0.0] * n
    phase = 0.0
    for i in range(n):
        t = i / SR
        p = i / max(1, n - 1)
        freq = 280.0 + 520.0 * math.exp(-t * 32.0)
        phase += 2.0 * math.pi * freq / SR
        env = math.sin(min(1.0, p * 8.0) * math.pi * 0.5) * math.exp(-t * 28.0)
        out[i] = math.sin(phase) * env * 0.65
    return out


def gen_tock(dur=0.07):
    n = int(dur * SR)
    out = [0.0] * n
    phase = 0.0
    for i in range(n):
        t = i / SR
        freq = 900.0 * math.exp(-t * 40.0) + 220.0
        phase += 2.0 * math.pi * freq / SR
        env = math.exp(-t * 65.0)
        out[i] = math.sin(phase) * env * 0.50
    return out


def gen_slam(dur=0.35):
    n = int(dur * SR)
    out = [0.0] * n
    phase = 0.0
    rng = random.Random(7)
    lp = 0.0
    for i in range(n):
        t = i / SR
        freq = 130.0 * math.exp(-t * 14.0) + 42.0
        phase += 2.0 * math.pi * freq / SR
        thud = math.sin(phase) * math.exp(-t * 10.0)
        lp = lp + 0.12 * (rng.uniform(-1.0, 1.0) - lp)
        impact = lp * math.exp(-t * 24.0) * 0.45
        out[i] = (thud * 0.75 + impact) * 0.7
    return out


def gen_sparkle(dur=0.26):
    n = int(dur * SR)
    out = [0.0] * n
    freqs = [1046.5, 1318.5, 1568.0, 2093.0]
    for i in range(n):
        t = i / SR
        s = 0.0
        for k, f in enumerate(freqs):
            dt = t - k * 0.035
            if dt > 0:
                s += math.sin(2.0 * math.pi * f * dt) * math.exp(-dt * 20.0) * 0.22
        out[i] = s
    return out


def gen_paper_rip(dur=0.24):
    """Crisp cardstock tear / paper-rip transition sound (high-passed crinkled noise + fiber bursts)."""
    n = int(dur * SR)
    out = [0.0] * n
    rng = random.Random(101)
    prev = 0.0
    lp = 0.0
    for i in range(n):
        t = i / SR
        p = i / max(1, n - 1)
        white = rng.uniform(-1.0, 1.0)
        # High-pass for crisp paper fiber texture
        hp = white - 0.72 * prev
        prev = white
        # Soften extreme harshness slightly
        lp = lp + 0.55 * (hp - lp)
        # Rapid irregular fiber-tear crackle envelope
        crackle = 0.60 + 0.40 * abs(math.sin(t * 175.0 + math.sin(t * 43.0) * 3.0))
        env = math.sin(min(1.0, p * 6.0) * math.pi * 0.5) * ((1.0 - p) ** 1.35)
        out[i] = lp * crackle * env * 0.62
    return out


def gen_paper_flip(dur=0.19):
    """Crisp page-turn / thick paper slide-and-snap transition sound."""
    n = int(dur * SR)
    out = [0.0] * n
    rng = random.Random(202)
    prev = 0.0
    lp = 0.0
    for i in range(n):
        t = i / SR
        p = i / max(1, n - 1)
        white = rng.uniform(-1.0, 1.0)
        hp = white - 0.65 * prev
        prev = white
        lp = lp + (0.28 + 0.35 * p) * (hp - lp)
        # Two-stage rustle + crisp paper settle snap
        rustle = math.sin(p * math.pi) ** 1.4
        snap = math.exp(-((p - 0.72) ** 2) / 0.008) * 0.9
        out[i] = lp * (rustle * 0.65 + snap * 0.55) * 0.68
    return out


SFX_MAP = {
    'whoosh': gen_whoosh,
    'slide': gen_whoosh,
    'pop': gen_pop,
    'tock': gen_tock,
    'tick': gen_tock,
    'slam': gen_slam,
    'thud': gen_slam,
    'sparkle': gen_sparkle,
    'chime': gen_sparkle,
    'paper': gen_paper_flip,
    'page': gen_paper_flip,
    'rip': gen_paper_rip,
    'crumple': gen_paper_rip,
}


REPO_ROOT = Path(__file__).resolve().parent.parent
STUDIO_SFX = {
    'subboom': 'subboom_1.wav',
    'riser': 'riser_1.wav',
    'riser2': 'riser_2.wav',
    'impact': 'impact_2.wav',
    'impact_bass': 'impact-bass-1.mp3',
    'swish': 'swish_1.wav',
    'sweepdown': 'sweepdown_1.wav',
}


def load_studio_sfx(filename):
    """Decode any studio WAV/MP3 from assets/sfx/ to 24kHz mono float list via bundled FFmpeg."""
    import glob, shutil, subprocess
    src = REPO_ROOT / 'assets' / 'sfx' / filename
    if not src.exists():
        return None
    ff = None
    for m in glob.glob(str(REPO_ROOT / 'node_modules' / '@ffmpeg-installer' / '*' / 'ffmpeg*')):
        if Path(m).is_file() and not m.endswith('.js'):
            ff = m
            break
    ff = ff or shutil.which('ffmpeg') or 'ffmpeg'
    try:
        res = subprocess.run(
            [ff, '-v', 'error', '-i', str(src), '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'],
            capture_output=True, check=True
        )
        n = len(res.stdout) // 2
        if n > 0:
            samps = struct.unpack(f'<{n}h', res.stdout)
            return [s / 32768.0 for s in samps]
    except Exception:
        pass
    return None


def main():
    proj = Path(sys.argv[1] if len(sys.argv) > 1 else '.')
    script = json.loads((proj / 'script.json').read_text(encoding='utf-8'))
    cues_path = proj / 'data' / 'cues.json'
    lines_path = proj / 'data' / 'lines.json'

    if cues_path.exists():
        cj = json.loads(cues_path.read_text(encoding='utf-8'))
        dur = float(cj['duration'])
        cues = cj.get('cues', [])
    else:
        dur = float(json.loads(lines_path.read_text(encoding='utf-8'))['duration'])
        cues = []

    total_samples = int(dur * SR) + SR // 10
    mix = [0.0] * total_samples

    # 1. Load narration.wav if present
    narr_path = proj / 'data' / 'narration.wav'
    if narr_path.exists() and script.get('voiceover', True) is not False:
        with wave.open(str(narr_path), 'rb') as wf:
            raw = wf.readframes(wf.getnframes())
            n_samp = len(raw) // 2
            samples = struct.unpack(f'<{n_samp}h', raw)
            limit = min(total_samples, n_samp)
            for i in range(limit):
                mix[i] += (samples[i] / 32768.0) * 0.92

    # 2. Mix studio + procedural SFX if enabled
    if script.get('sfx', True) is not False and cues:
        cache = {}
        for c in cues:
            ctype = c.get('type', c.get('kind', 'pop'))
            if ctype not in cache:
                buf = load_studio_sfx(STUDIO_SFX[ctype]) if ctype in STUDIO_SFX else None
                if buf is None:
                    fn = SFX_MAP.get(ctype, gen_pop)
                    buf = fn()
                cache[ctype] = buf
            buf = cache[ctype]
            gain = float(c.get('gain', 0.5)) * 0.65
            start_idx = max(0, int(float(c.get('at', c.get('t', 0.0))) * SR))
            end_idx = min(total_samples, start_idx + len(buf))
            for i in range(start_idx, end_idx):
                mix[i] += buf[i - start_idx] * gain

    # 3. Soft clip & write 16-bit PCM WAV
    out_path = proj / 'data' / 'mix.wav'
    pcm = bytearray(total_samples * 2)
    for i, v in enumerate(mix):
        # Soft tanh limiter
        v = math.tanh(v)
        iv = max(-32767, min(32767, int(v * 32000)))
        struct.pack_into('<h', pcm, i * 2, iv)

    with wave.open(str(out_path), 'wb') as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(bytes(pcm))

    print(f"Mixed audio saved: {out_path} ({dur:.2f}s, {len(cues)} SFX cues, music={script.get('music', 'none')})")


if __name__ == '__main__':
    main()

