"""Speak Persian from persian-core spelling.

Ordinary text-to-speech reads Persian script, which leaves out most vowels, so
it has to guess them. This reads the canonical spelling instead (mīkhām beram),
where every vowel is written, and passes the exact sounds to the voice.

    pip install onnxruntime numpy soundfile
    python voice/speak.py --get                       # download the voice, once
    python voice/speak.py "mīkhām beram" out.mp3
    python voice/speak.py --list clips.json out/      # [{"id": "l07-01", "say": "khūbeh"}]

The voice is Piper's fa_IR-ganji_adabi. Its own recordings are CC0, but it was
trained on from Piper's English "lessac" voice, whose recordings are licensed
for research only. Check that before selling anything made with it. ffmpeg does
the mp3s.
"""
import json
import os
import re
import subprocess
import sys
import tarfile
import urllib.request

VOICE = 'vits-piper-fa_IR-ganji_adabi-medium'
URL = f'https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/{VOICE}.tar.bz2'
CACHE = os.environ.get('PERSIAN_VOICE_DIR', os.path.expanduser('~/.cache/persian-core-voice'))
RATE = 22050

# Longest first, so kh is never read as k + h.
SOUNDS = [('kh', 'x'), ('gh', 'q1'), ('sh', 'ʃ'), ('ch', 'tʃ'), ('zh', 'ʒ'),
          ('ā', 'ɑ'), ('ī', 'i'), ('ū', 'uː'), ('g', 'ɡ'), ('j', 'dʒ'), ('y', 'j'), ("'", 'ʔ')]
SOUNDS += [(c, c) for c in 'aeiobdfhklmnpqrstvz']
VOWELS = 'āīūaeio'

# Persian words are stressed on the last syllable, with these exceptions.
FIRST = {'bāyad', 'nabāyad', 'valī', 'āreh', 'baleh', 'ageh', 'agar', 'lotfan', 'hattā', 'kheylī', 'cherā', 'yanī',
         "ya'nī", 'shāyad', 'chon', 'amā', 'ammā', 'balkeh', 'mersī', 'hamīsheh', 'hanūz', 'albatteh', 'khayr'}
PREFIXED = re.compile(r'^(ne|mī|miy|be|bo|bi|na)(?=.)')


def split(word):
    out, i = [], 0
    while i < len(word):
        for spelled, sound in SOUNDS:
            if word.startswith(spelled, i):
                out.append((spelled, sound))
                i += len(spelled)
                break
        else:
            raise ValueError(f'no sound for {word[i]!r} in {word!r}')
    return out


def sounds(word, verb=None):
    """The voice's sounds for one word, for example mīkhām -> mˈixɑm.

    A hyphen marks the start of an ending that isn't stressed: khūb-eh,
    dūst-am, khūneh-ye.
    """
    word = word.lower().replace('eh-', 'e-')
    stem = word.split('-')[0]
    whole = word.replace('-', '')
    if verb is None:
        verb = bool(re.match(r'^(nemī|nemiy|mī|miy)', whole))
    silent = whole.endswith('eh')  # the h is only spelling
    parts = split(whole[:-1] if silent else whole)
    vowels = [i for i, (s, _) in enumerate(parts) if s in VOWELS]
    in_stem = [i for i, (s, _) in enumerate(split(stem)) if s in VOWELS]
    if not vowels:
        at = None
    elif whole in FIRST or (verb and PREFIXED.match(whole)):
        at = vowels[0]
    else:
        at = (in_stem or vowels)[-1]
    out = ''
    for i, (_, sound) in enumerate(parts):
        out += ('ˈ' if i == at else '') + sound
    return out + ('ː' if silent else '')


def pace(text):
    """One word on its own is over too quickly to catch, so it's said slower."""
    return 1.4 if len(text.split()) == 1 else 1.15


def sentence(text, verbs=()):
    out = []
    for token in text.split():
        core = token.strip('.,!?؟،')
        mark = '?' if token[-1] in '?؟' else ',' if token[-1] in ',،' else ''
        out.append(sounds(core, verb=True if core in verbs else None) + mark)
    text = ' '.join(out)
    return text if text[-1] in '?' else text + '.'


class Voice:
    def __init__(self, folder=None):
        import onnxruntime
        folder = folder or os.path.join(CACHE, VOICE)
        model = next(os.path.join(folder, f) for f in os.listdir(folder) if f.endswith('.onnx'))
        with open(model + '.json', encoding='utf-8') as f:
            self.ids = json.load(f)['phoneme_id_map']
        onnxruntime.set_seed(0)
        self.model = onnxruntime.InferenceSession(model)

    def __call__(self, spoken, slow=1.15, variety=0.4, rhythm=0.5):
        import numpy as np
        ids = [1, 0]
        for ch in spoken:
            ids += self.ids[ch] + [0]
        ids.append(2)
        wave = self.model.run(None, {
            'input': np.array([ids], np.int64),
            'input_lengths': np.array([len(ids)], np.int64),
            'scales': np.array([variety, slow, rhythm], np.float32),
        })[0].squeeze()
        return wave / max(1e-6, abs(wave).max()) * 0.8


def save(wave, path):
    """Trim the silence, match the loudness of the other clips, and write an mp3."""
    clean = ('silenceremove=start_periods=1:start_threshold=-45dB,areverse,'
             'silenceremove=start_periods=1:start_threshold=-45dB,areverse,'
             'adelay=60,apad=pad_dur=0.12,loudnorm=I=-18:TP=-2:LRA=7')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-',
                    '-af', clean, '-ar', '24000', '-b:a', '48k', path], input=wave.astype('float32').tobytes(), check=True)


def get():
    os.makedirs(CACHE, exist_ok=True)
    archive = os.path.join(CACHE, 'voice.tar.bz2')
    urllib.request.urlretrieve(URL, archive)
    with tarfile.open(archive) as t:
        t.extractall(CACHE, filter='data')
    os.remove(archive)
    print('Voice saved in', CACHE)


def main():
    args = sys.argv[1:]
    if args == ['--get']:
        return get()
    if len(args) == 3 and args[0] == '--list':
        with open(args[1], encoding='utf-8') as f:
            clips = json.load(f)
        os.makedirs(args[2], exist_ok=True)
        voice = Voice()
        for clip in clips:
            path = os.path.join(args[2], f"{clip['id']}.mp3")
            if not os.path.exists(path):
                save(voice(sentence(clip['say'], clip.get('verbs', ())), slow=pace(clip['say'])), path)
                print(clip['id'], clip['say'])
        return None
    if len(args) == 2:
        return save(Voice()(sentence(args[0]), slow=pace(args[0])), args[1])
    sys.exit(__doc__)


if __name__ == '__main__':
    main()
