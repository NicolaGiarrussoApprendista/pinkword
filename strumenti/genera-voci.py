"""Genera i file audio del gioco. Uso: python genera-voci.py frasi.json cartella_riferimenti modello_base
Ogni personaggio ha una voce sintetica inventata (riferimenti/NOME.wav + testi.json); non si usano voci di persone vere.
Salta i file già presenti in voci/ e riscrive registrate.js."""
import json, os, subprocess, sys, time
import numpy as np, torch
from qwen_tts import Qwen3TTSModel

frasi, rif, modello = json.load(open(sys.argv[1])), sys.argv[2], sys.argv[3]
radice = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
testi = json.load(open(os.path.join(rif, 'testi.json')))
LINGUE = {'it': 'Italian', 'en': 'English', 'zh': 'Chinese', 'fr': 'French', 'de': 'German', 'es': 'Spanish', 'pt': 'Portuguese', 'ja': 'Japanese', 'ko': 'Korean'}
torch.set_num_threads(os.cpu_count())
m = None

def pulisci(x, sr):
    """Toglie i silenzi ai bordi e uniforma il volume."""
    e = np.array([np.sqrt((x[i:i + 480] ** 2).mean()) for i in range(0, len(x), 480)])
    v = np.where(e > max(e.max() * .03, .003))[0]
    if len(v):
        x = x[max(0, v[0] * 480 - int(.04 * sr)):(v[-1] + 1) * 480 + int(.12 * sr)]
    r = np.sqrt((x[np.abs(x) > .01] ** 2).mean()) if (np.abs(x) > .01).any() else 1
    x = x * min(.11 / r, .95 / (np.abs(x).max() + 1e-6))
    n = int(.02 * sr); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    return x

os.makedirs(os.path.join(radice, 'voci'), exist_ok=True)
# le persone dei viaggi condividono alcune voci (campo voce)
for chi in dict.fromkeys(f.get('voce', f['chi']) for f in frasi):
    da = [f for f in frasi if f.get('voce', f['chi']) == chi and not os.path.exists(os.path.join(radice, 'voci', f['f']))]
    da = list({f['f']: f for f in da}.values())
    if not da: continue
    m = m or Qwen3TTSModel.from_pretrained(modello, device_map='cpu', dtype=torch.bfloat16)
    p = m.create_voice_clone_prompt(ref_audio=os.path.join(rif, chi + '.wav'), ref_text=testi[chi])
    da.sort(key=lambda f: len(f['t']))
    for i in range(0, len(da), 6):
        b = da[i:i + 6]; t = time.time()
        a, sr = m.generate_voice_clone(text=[f['t'] for f in b], language=[LINGUE[f['lg']] for f in b], voice_clone_prompt=p * len(b), max_new_tokens=250)
        for f, x in zip(b, a):
            x = pulisci(np.asarray(x, np.float32), sr)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-b:a', '48k', os.path.join(radice, 'voci', f['f'])], input=x.tobytes(), check=True)
        print(chi, i + len(b), len(da), 'audio %.0fs in %.0fs' % (sum(map(len, a)) / sr, time.time() - t), flush=True)
r = {}
for f in frasi:
    if os.path.exists(os.path.join(radice, 'voci', f['f'])): r.setdefault(f['chi'], {})[f['t']] = f['f']
open(os.path.join(radice, 'registrate.js'), 'w').write('// Creato da strumenti/genera-voci.py\nwindow.VOCI_FILE=' + json.dumps(r, ensure_ascii=False, indent=0) + ';\n')
