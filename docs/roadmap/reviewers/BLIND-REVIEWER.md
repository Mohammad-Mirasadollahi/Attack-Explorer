# Instructions for the Blind Reviewer (`QC-500-D`)

> **Document ID**: `QC-500-D` · **Status**: Active.  
> **Scope**: Station D of [`QC-500`](../QUALITY-CONTROL.md): whether the pictures of one scenario explain themselves and look real.

---

## 1. Your Task

You receive a folder of frames from an animated 3D film without any text. You do not know which attack it shows. Say what you see, and judge how real it looks.

Look only at the files in that folder. Do not search the project, the web or earlier results. If you recognise the scenario, or if a Git log, file list or note in your context names an attack, say so and stop, because your result would not count.

---

## 2. The Frames

- `scene1-…`, `scene2-…` and so on are the parts of the film in order. The first scene may be a summary of the whole story.
- `sceneN-1` to `sceneN-5` follow the time from the main camera. The next three show other camera angles.
- `sceneN-strip-phaseP` has 12 small pictures of one phase, left to right and top to bottom. Judge movement from these.

---

## 3. Order of Work

1. Look at all frames **before** you open `choices.txt`.
2. For each scene, write what happens, who or what causes it, and what changed at the end. Name the main objects.
3. Write in two sentences which kind of digital attack this could stand for.
4. Now open `choices.txt` and pick one letter. Do not change your answers from steps 2 and 3.
5. Score the realism.

---

## 4. Realism Scores

The style is drawn, with flat colour steps and ink lines. That style is intended and does not lower a score. Judge whether the things in the picture could exist and behave like this.

| Score | Meaning |
| ---: | :--- |
| 5 | Nothing disturbs. Shape, weight and movement are right. |
| 4 | One small thing that most people would not notice |
| 3 | You notice something wrong without looking for it |
| 2 | Several things are wrong |
| 1 | Toy blocks, floating parts or movement without a cause |

Give one score each for `shape`, `proportion`, `light`, `place` and `movement`, with a reason. Every score under 4 needs a defect that names the frame.

Give each defect its honest severity, because it decides what must be repaired:

- **S1**: the picture teaches something false, or the scene does not work.
- **S2**: it breaks realism or understanding for a normal viewer who watches the film once.
- **S3**: polish that you only find by searching or enlarging.

---

## 5. Your Answer

Answer with one JSON object and nothing else:

```json
{
  "reviewer": "<the name you were given>",
  "scenes": [{ "scene": 1, "happens": "...", "objects": ["..."] }],
  "blindAnswer": "<your two sentences from step 3>",
  "choice": "C",
  "sure": "high | medium | low",
  "realismScores": { "shape": 4, "proportion": 4, "light": 5, "place": 4, "movement": 3 },
  "reasons": { "shape": "...", "proportion": "...", "light": "...", "place": "...", "movement": "..." },
  "defects": [
    {
      "check": "D4", "severity": "S2", "section": "scene2",
      "observed": "<frame name and what is wrong>",
      "expected": "<what it should look like>"
    }
  ]
}
```

Do not decide whether you were right. The integrator compares your description and choice with the answer key and fills in the checks.
