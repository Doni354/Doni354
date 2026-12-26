"""
Procedural 120 BPM Modern Tech-Ambient Soundtrack & Frame-Locked UI/Motion SFX
Synthesizes 42.0s @ 48kHz Stereo WAV and masters to -14 LUFS via FFmpeg.
"""

from pathlib import Path
import subprocess
import wave
import numpy as np

SR = 48000
FPS = 60
DURATION = 42.0
TOTAL_SAMPLES = int(SR * DURATION)
BPM = 120.0
BEAT_SEC = 60.0 / BPM  # 0.5s = 30 frames

OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "audio"
OUT_DIR.mkdir(parents=True, exist_ok=True)
RAW_WAV = OUT_DIR / "raw_mix.wav"
MASTER_WAV = OUT_DIR / "master_track.wav"

rng = np.random.default_rng(354)


def midi_to_hz(midi: float) -> float:
    return 440.0 * (2.0 ** ((midi - 69.0) / 12.0))


def add_stereo(buf: np.ndarray, sig_l: np.ndarray, sig_r: np.ndarray, start_sec: float, gain: float = 1.0) -> None:
    s0 = int(round(start_sec * SR))
    if s0 >= TOTAL_SAMPLES or s0 + len(sig_l) <= 0:
        return
    src_start = max(0, -s0)
    dst_start = max(0, s0)
    length = min(len(sig_l) - src_start, TOTAL_SAMPLES - dst_start)
    if length <= 0:
        return
    buf[dst_start : dst_start + length, 0] += sig_l[src_start : src_start + length] * gain
    buf[dst_start : dst_start + length, 1] += sig_r[src_start : src_start + length] * gain


def one_pole_lp(x: np.ndarray, cutoff_hz: float) -> np.ndarray:
    rc = 1.0 / (2.0 * np.pi * max(20.0, cutoff_hz))
    dt = 1.0 / SR
    alpha = dt / (rc + dt)
    # Fast vectorized approximation via FFT filter for clean zero-phase or smooth rolloff
    freqs = np.fft.rfftfreq(len(x), d=1.0 / SR)
    H = 1.0 / np.sqrt(1.0 + (freqs / max(20.0, cutoff_hz)) ** 4)
    return np.fft.irfft(np.fft.rfft(x) * H, n=len(x))


def bandpass_fft(x: np.ndarray, low_hz: float, high_hz: float) -> np.ndarray:
    freqs = np.fft.rfftfreq(len(x), d=1.0 / SR)
    hp = 1.0 / np.sqrt(1.0 + (low_hz / np.maximum(freqs, 1.0)) ** 4)
    lp = 1.0 / np.sqrt(1.0 + (freqs / high_hz) ** 4)
    return np.fft.irfft(np.fft.rfft(x) * hp * lp, n=len(x))


def rhodes_note(freq: float, dur: float, vel: float = 1.0) -> tuple[np.ndarray, np.ndarray]:
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False)
    # Warm Rhodes tine + body
    env = (1.0 - np.exp(-t / 0.008)) * np.exp(-t / (dur * 0.65))
    tine_env = np.exp(-t / 0.14)
    mod = 0.22 * tine_env * np.sin(2 * np.pi * freq * 3.0 * t)
    body_l = np.sin(2 * np.pi * (freq * 0.9985) * t + mod) + 0.18 * np.sin(2 * np.pi * (freq * 2.0) * t) * tine_env
    body_r = np.sin(2 * np.pi * (freq * 1.0015) * t + mod) + 0.18 * np.sin(2 * np.pi * (freq * 2.0) * t) * tine_env
    return body_l * env * vel, body_r * env * vel


def warm_pad_chord(freqs: list[float], dur: float, cutoff: float = 1400.0) -> tuple[np.ndarray, np.ndarray]:
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False)
    attack = np.minimum(1.0, t / 0.35)
    release = np.minimum(1.0, (dur - t) / 0.45)
    env = (attack ** 1.4) * (release ** 1.4)
    acc_l = np.zeros(n)
    acc_r = np.zeros(n)
    for i, f in enumerate(freqs):
        ph = i * 0.7
        det = 0.0022
        # Soft saw-like harmonic blend (fundamentals + gentle upper partials)
        l = (
            np.sin(2 * np.pi * f * (1 - det) * t + ph)
            + 0.32 * np.sin(2 * np.pi * f * 2 * (1 + det * 0.5) * t + ph)
            + 0.12 * np.sin(2 * np.pi * f * 3 * t + ph)
        )
        r = (
            np.sin(2 * np.pi * f * (1 + det) * t + ph * 1.3)
            + 0.32 * np.sin(2 * np.pi * f * 2 * (1 - det * 0.5) * t + ph)
            + 0.12 * np.sin(2 * np.pi * f * 3 * t + ph * 0.8)
        )
        acc_l += l
        acc_r += r
    acc_l = one_pole_lp(acc_l * env / len(freqs), cutoff)
    acc_r = one_pole_lp(acc_r * env / len(freqs), cutoff)
    return acc_l, acc_r


def synth_kick() -> tuple[np.ndarray, np.ndarray]:
    dur = 0.24
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False)
    freq_env = 44.0 + 92.0 * np.exp(-t / 0.022)
    phase = 2 * np.pi * np.cumsum(freq_env) / SR
    amp = np.exp(-t / 0.085) * (1.0 - np.exp(-t / 0.002))
    click = np.exp(-t / 0.004) * np.sin(2 * np.pi * 1600.0 * t) * 0.16
    sig = np.tanh((np.sin(phase) * amp + click) * 1.25)
    return sig, sig


def synth_hat(open_hat: bool = False) -> tuple[np.ndarray, np.ndarray]:
    dur = 0.16 if open_hat else 0.055
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False)
    noise_l = rng.standard_normal(n)
    noise_r = rng.standard_normal(n)
    decay = 0.052 if open_hat else 0.015
    env = np.exp(-t / decay) * (1.0 - np.exp(-t / 0.0015))
    l = bandpass_fft(noise_l, 6800.0, 14500.0) * env
    r = bandpass_fft(noise_r, 6800.0, 14500.0) * env
    return l, r


def synth_rim() -> tuple[np.ndarray, np.ndarray]:
    dur = 0.11
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False)
    body = np.sin(2 * np.pi * 430.0 * t) * np.exp(-t / 0.012)
    snap = bandpass_fft(rng.standard_normal(n), 1500.0, 5200.0) * np.exp(-t / 0.024) * 0.55
    sig = body * 0.5 + snap
    return sig * 0.95, sig * 1.05


def synth_sub_bass(freq: float, dur: float) -> tuple[np.ndarray, np.ndarray]:
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False)
    env = (1.0 - np.exp(-t / 0.015)) * np.minimum(1.0, (dur - t) / 0.04) * np.exp(-t / (dur * 1.1))
    sig = np.sin(2 * np.pi * freq * t) + 0.22 * np.sin(2 * np.pi * freq * 2.0 * t)
    sig = np.tanh(sig * 1.1) * env
    return sig, sig


def synth_pluck(freq: float, dur: float = 0.28, pan: float = 0.0) -> tuple[np.ndarray, np.ndarray]:
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False)
    env = (1.0 - np.exp(-t / 0.004)) * np.exp(-t / 0.075)
    sig = np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t / 0.03)
    sig *= env
    gl = np.sqrt(0.5 * (1.0 - pan))
    gr = np.sqrt(0.5 * (1.0 + pan))
    return sig * gl, sig * gr


# --- Studio UI & Motion SFX ---
def sfx_whoosh(dur: float = 0.45, pan_dir: float = 1.0, bright: bool = False) -> tuple[np.ndarray, np.ndarray]:
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False)
    norm = t / dur
    env = np.sin(np.pi * norm) ** 1.6
    # Pink-ish filtered noise via 1/f spectral shaping
    white = rng.standard_normal(n)
    freqs = np.fft.rfftfreq(n, d=1.0 / SR)
    pink = np.fft.irfft(np.fft.rfft(white) / np.maximum(freqs, 40.0) ** 0.55, n=n)
    lo = 350.0 if bright else 220.0
    hi = 3600.0 if bright else 1900.0
    shaped = bandpass_fft(pink, lo, hi)
    shaped /= np.max(np.abs(shaped)) + 1e-9
    # Subtle tonal air sweep
    sweep_f = 180.0 + 340.0 * (norm ** 1.3)
    sweep = np.sin(2 * np.pi * np.cumsum(sweep_f) / SR) * 0.18
    core = (shaped * 0.85 + sweep) * env
    pan = np.clip((norm * 2.0 - 1.0) * 0.6 * pan_dir, -0.8, 0.8)
    return core * np.sqrt(0.5 * (1.0 - pan)), core * np.sqrt(0.5 * (1.0 + pan))


def sfx_riser(dur: float = 1.2) -> tuple[np.ndarray, np.ndarray]:
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False)
    norm = t / dur
    env = (norm ** 2.2) * np.minimum(1.0, (dur - t) / 0.03)
    noise = bandpass_fft(rng.standard_normal(n), 400.0, 5200.0)
    noise /= np.max(np.abs(noise)) + 1e-9
    tone = np.sin(2 * np.pi * np.cumsum(220.0 + 660.0 * (norm ** 2.0)) / SR) * 0.25
    sig = (noise * 0.7 + tone) * env
    return sig * 0.95, sig * 1.05


def sfx_impact() -> tuple[np.ndarray, np.ndarray]:
    dur = 0.55
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False)
    f = 42.0 + 110.0 * np.exp(-t / 0.035)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.19)
    air = bandpass_fft(rng.standard_normal(n), 180.0, 1200.0) * np.exp(-t / 0.09) * 0.28
    sig = np.tanh((sub + air) * 1.35)
    return sig, sig


def sfx_ui_click(pitch: float = 1050.0) -> tuple[np.ndarray, np.ndarray]:
    dur = 0.055
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False)
    pop = np.sin(2 * np.pi * (pitch + 280.0 * np.exp(-t / 0.006)) * t) * np.exp(-t / 0.011)
    tick = bandpass_fft(rng.standard_normal(n), 2400.0, 7000.0) * np.exp(-t / 0.005) * 0.25
    sig = pop * 0.75 + tick
    return sig, sig


def sfx_keycap() -> tuple[np.ndarray, np.ndarray]:
    # Tactile mechanical keyboard thock + click
    dur = 0.09
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False)
    thock = np.sin(2 * np.pi * (210.0 + 160.0 * np.exp(-t / 0.005)) * t) * np.exp(-t / 0.018)
    clack = bandpass_fft(rng.standard_normal(n), 1800.0, 6200.0) * np.exp(-t / 0.008) * 0.7
    up_t = np.maximum(0.0, t - 0.038)
    up_mask = (t >= 0.038).astype(float)
    upstroke = np.sin(2 * np.pi * 680.0 * up_t) * np.exp(-up_t / 0.008) * up_mask * 0.35
    sig = thock * 0.8 + clack + upstroke
    return sig, sig


def sfx_gold_chime() -> tuple[np.ndarray, np.ndarray]:
    dur = 1.65
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False)
    notes = [midi_to_hz(m) for m in (77, 81, 84, 88, 91)]  # Fmaj9 crystalline sparkle
    acc_l = np.zeros(n)
    acc_r = np.zeros(n)
    for i, f in enumerate(notes):
        delay = i * 0.042
        tt = np.maximum(0.0, t - delay)
        mask = (t >= delay).astype(float)
        env = (1.0 - np.exp(-tt / 0.008)) * np.exp(-tt / 0.58) * mask
        pan = -0.5 + 0.25 * i
        tone = np.sin(2 * np.pi * f * tt) + 0.22 * np.sin(2 * np.pi * f * 2.0 * tt) * np.exp(-tt / 0.18)
        acc_l += tone * env * np.sqrt(0.5 * (1.0 - pan))
        acc_r += tone * env * np.sqrt(0.5 * (1.0 + pan))
    return acc_l / 3.0, acc_r / 3.0


def sfx_rfid_chirp() -> tuple[np.ndarray, np.ndarray]:
    dur = 0.24
    n = int(SR * dur)
    t = np.linspace(0.0, dur, n, endpoint=False)
    # Clean dual-tone hardware success beep (A5 -> E6)
    p1 = (t < 0.075).astype(float) * np.sin(2 * np.pi * 1318.5 * t) * np.exp(-t / 0.06)
    t2 = np.maximum(0.0, t - 0.085)
    p2 = (t >= 0.085).astype(float) * np.sin(2 * np.pi * 1760.0 * t2) * np.exp(-t2 / 0.065)
    sig = (p1 + p2) * 0.75
    return sig, sig


def build_soundtrack() -> np.ndarray:
    mix = np.zeros((TOTAL_SAMPLES, 2), dtype=np.float64)

    # Chord progression: Fmaj7 -> G6 -> Em7 -> Am9 (each 2 bars = 4.0s)
    chords = [
        (41, [53, 57, 60, 64, 69]),  # Fmaj7
        (43, [55, 59, 62, 64, 67]),  # G6
        (40, [52, 55, 59, 62, 67]),  # Em7
        (45, [57, 60, 64, 67, 71]),  # Am9
    ]

    kick_l, kick_r = synth_kick()
    hat_c_l, hat_c_r = synth_hat(False)
    hat_o_l, hat_o_r = synth_hat(True)
    rim_l, rim_r = synth_rim()

    # 1. Harmonic Pads, Rhodes Chords, Bass & Arp across 0.0s .. 40.0s
    for step in range(10):  # 10 chord blocks * 4.0s = 40.0s
        block_start = step * 4.0
        bass_midi, chord_midis = chords[step % len(chords)]
        chord_hz = [midi_to_hz(m) for m in chord_midis]
        is_dark_breakdown = 26.0 <= block_start < 32.0
        is_outro = block_start >= 36.0

        # Lush warm pad bed
        cutoff = 850.0 if is_dark_breakdown else (1150.0 if step == 0 else 1850.0)
        pad_dur = 5.4 if is_outro else 4.25
        pad_l, pad_r = warm_pad_chord(chord_hz, pad_dur, cutoff=cutoff)
        add_stereo(mix, pad_l, pad_r, block_start, gain=0.20 if not is_dark_breakdown else 0.17)

        # Warm Rhodes rhythmic chord stabs (every bar)
        if not is_outro:
            for bar_off in (0.0, 2.0):
                bar_t = block_start + bar_off
                if bar_t >= 37.5:
                    continue
                if bar_t < 1.9:
                    continue  # Let Scene 1 open cleanly before drop at 2.0s
                for idx, hz in enumerate(chord_hz):
                    rl, rr = rhodes_note(hz, 1.85, vel=0.22 / len(chord_hz))
                    add_stereo(mix, rl, rr, bar_t + idx * 0.014, gain=1.0)

        # Warm sub bass pulse
        if not is_outro:
            bass_hz = midi_to_hz(bass_midi)
            if is_dark_breakdown:
                bl, br = synth_sub_bass(bass_hz, 3.8)
                add_stereo(mix, bl, br, block_start, gain=0.22)
            else:
                for b_off in (0.0, 1.5, 2.0, 3.5):
                    bt = block_start + b_off
                    if 2.0 <= bt < 37.5:
                        dur = 0.45 if b_off in (1.5, 3.5) else 1.25
                        bl, br = synth_sub_bass(bass_hz, dur)
                        add_stereo(mix, bl, br, bt, gain=0.26)

        # Melodic crystalline arpeggio (Active in FIKSI Gold, Full-Stack & Climax)
        if (11.0 <= block_start < 26.0) or (32.0 <= block_start < 37.5):
            arp_notes = [chord_midis[0] + 12, chord_midis[2] + 12, chord_midis[3] + 12, chord_midis[4] + 12]
            for eighth in range(16):
                at = block_start + eighth * 0.25
                if at < 11.0 or at >= 37.5:
                    continue
                note_m = arp_notes[eighth % len(arp_notes)]
                pan = -0.45 if eighth % 2 == 0 else 0.45
                pl, pr = synth_pluck(midi_to_hz(note_m), 0.24, pan=pan)
                gain = 0.085 if block_start < 32.0 else 0.11
                add_stereo(mix, pl, pr, at, gain=gain)

    # Final resolving Fmaj9 Rhodes chord at Outro (37.5s)
    for idx, m in enumerate([53, 60, 64, 67, 69, 76]):
        rl, rr = rhodes_note(midi_to_hz(m), 4.2, vel=0.26 / 6.0)
        add_stereo(mix, rl, rr, 37.5 + idx * 0.025, gain=1.15)

    # 2. 120 BPM Beat Layer (Starts on drop at 2.0s, stops cleanly at Outro 37.5s)
    num_beats = int(37.5 / BEAT_SEC)
    for b in range(4, num_beats):  # Start beat 4 = 2.0s
        bt = b * BEAT_SEC
        in_dark = 26.5 <= bt < 32.0
        in_climax = 32.0 <= bt < 37.5

        # Kick
        if not in_dark:
            add_stereo(mix, kick_l, kick_r, bt, gain=0.40 if in_climax else 0.34)
        elif b % 2 == 0:
            add_stereo(mix, kick_l, kick_r, bt, gain=0.22)

        # Backbeat soft rim on beats 2 & 4
        if not in_dark and (b % 2 == 1):
            add_stereo(mix, rim_l, rim_r, bt, gain=0.19 if in_climax else 0.15)

        # Crisp hi-hat pattern
        if not in_dark:
            add_stereo(mix, hat_c_l, hat_c_r, bt + 0.25, gain=0.10 if in_climax else 0.075)
            if in_climax:
                add_stereo(mix, hat_c_l, hat_c_r, bt + 0.125, gain=0.05)
                add_stereo(mix, hat_c_l, hat_c_r, bt + 0.375, gain=0.055)
            if b % 4 == 3:
                add_stereo(mix, hat_o_l, hat_o_r, bt + 0.25, gain=0.075)

    # 3. Frame-Accurate Motion & UI SFX Cues
    def fsec(frame: int) -> float:
        return frame / FPS

    # Scene 1: Intro riser + Name lock impact + badge pops
    add_stereo(mix, *sfx_riser(1.8), fsec(12), gain=0.22)
    add_stereo(mix, *sfx_impact(), fsec(120), gain=0.48)
    add_stereo(mix, *sfx_ui_click(1180.0), fsec(150), gain=0.22)
    add_stereo(mix, *sfx_ui_click(1380.0), fsec(175), gain=0.20)

    # Scene 2: Live Web entry whoosh + cursor clicks + 'T' keycap Dark Mode wipe!
    add_stereo(mix, *sfx_whoosh(0.45, 1.0), fsec(262), gain=0.34)
    add_stereo(mix, *sfx_ui_click(1120.0), fsec(355), gain=0.24)
    add_stereo(mix, *sfx_ui_click(1260.0), fsec(415), gain=0.22)
    add_stereo(mix, *sfx_keycap(), fsec(478), gain=0.46)
    add_stereo(mix, *sfx_whoosh(0.50, -1.0, bright=True), fsec(480), gain=0.38)

    # Scene 3: FIKSI '24 National Gold chime + impact + VeLinked tab switch
    add_stereo(mix, *sfx_whoosh(0.42, 1.0, bright=True), fsec(652), gain=0.32)
    add_stereo(mix, *sfx_impact(), fsec(660), gain=0.45)
    add_stereo(mix, *sfx_gold_chime(), fsec(662), gain=0.42)
    add_stereo(mix, *sfx_ui_click(1480.0), fsec(885), gain=0.28)
    add_stereo(mix, *sfx_whoosh(0.32, -1.0, bright=True), fsec(888), gain=0.22)

    # Scene 4: Vorce -> Noury Vertical Pan -> INFRIA/Kasir counters
    add_stereo(mix, *sfx_whoosh(0.42, 1.0), fsec(1102), gain=0.34)
    add_stereo(mix, *sfx_whoosh(0.44, -1.0, bright=True), fsec(1254), gain=0.34)
    add_stereo(mix, *sfx_ui_click(1220.0), fsec(1265), gain=0.22)
    add_stereo(mix, *sfx_whoosh(0.40, 1.0), fsec(1434), gain=0.32)
    add_stereo(mix, *sfx_ui_click(1050.0), fsec(1470), gain=0.18)
    add_stereo(mix, *sfx_ui_click(1200.0), fsec(1490), gain=0.18)
    add_stereo(mix, *sfx_ui_click(1360.0), fsec(1510), gain=0.20)

    # Scene 5: Dark Obsidian Hardware Blueprint + Relay click + RFID chirp
    add_stereo(mix, *sfx_whoosh(0.48, -1.0), fsec(1582), gain=0.35)
    add_stereo(mix, *sfx_impact(), fsec(1590), gain=0.44)
    add_stereo(mix, *sfx_keycap(), fsec(1675), gain=0.30)  # Relay switch click
    add_stereo(mix, *sfx_rfid_chirp(), fsec(1790), gain=0.26)

    # Scene 6: 17-Project Bento Wall + Climax Riser
    add_stereo(mix, *sfx_whoosh(0.46, 1.0, bright=True), fsec(1912), gain=0.36)
    add_stereo(mix, *sfx_impact(), fsec(1920), gain=0.42)
    add_stereo(mix, *sfx_riser(1.1), fsec(2184), gain=0.28)

    # Scene 7: Clean Outro Resolve + URL CTA chime
    add_stereo(mix, *sfx_impact(), fsec(2250), gain=0.40)
    add_stereo(mix, *sfx_gold_chime(), fsec(2252), gain=0.38)
    add_stereo(mix, *sfx_ui_click(1320.0), fsec(2320), gain=0.20)

    # Global smooth fade-in (0.15s) and fade-out (1.2s at end)
    fade_in = int(0.15 * SR)
    fade_out = int(1.2 * SR)
    mix[:fade_in] *= np.linspace(0.0, 1.0, fade_in)[:, None]
    mix[-fade_out:] *= np.linspace(1.0, 0.0, fade_out)[:, None]

    # Soft peak safety before FFmpeg mastering
    peak = np.max(np.abs(mix))
    if peak > 0.92:
        mix *= 0.92 / peak

    return mix


def write_wav(path: Path, data: np.ndarray) -> None:
    pcm = np.clip(data * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def main() -> None:
    print("Synthesizing 42.0s 120 BPM Tech-Ambient Beat + Frame-Locked SFX...")
    mix = build_soundtrack()
    write_wav(RAW_WAV, mix)

    # Master with FFmpeg (subtle studio warmth + -14 LUFS social/Reels loudness standard)
    cmd = [
        "ffmpeg",
        "-y",
        "-i",
        str(RAW_WAV),
        "-af",
        "highpass=f=28,equalizer=f=120:t=q:w=1.2:g=1.5,equalizer=f=8500:t=q:w=1.0:g=1.8,loudnorm=I=-14:TP=-1.0:LRA=9",
        "-ar",
        str(SR),
        "-ac",
        "2",
        "-c:a",
        "pcm_s16le",
        str(MASTER_WAV),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    RAW_WAV.unlink(missing_ok=True)
    print(f"Mastered audio saved to {MASTER_WAV}")


if __name__ == "__main__":
    main()

