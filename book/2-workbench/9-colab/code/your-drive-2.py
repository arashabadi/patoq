import json
import pathlib

diary = pathlib.Path("diary.json")
diary.unlink(missing_ok=True)


def work(samples, stop_after=None):
    done = json.loads(diary.read_text()) if diary.exists() else {}
    new = [s for s in samples if s not in done]
    for sample in new[:stop_after]:
        done[sample] = len(sample) * 100
        diary.write_text(json.dumps(done))
    return len(new[:stop_after]), len(done)


samples = ["s1", "s2", "s3", "s4", "s5"]
print("first evening: %d done, %d in the diary" % work(samples, stop_after=3))
print("next morning: %d done, %d in the diary" % work(samples))
assert len(json.loads(diary.read_text())) == len(samples)
