# Instructions for the Fact Reviewer (`QC-500-C`)

> **Document ID**: `QC-500-C` · **Status**: Active.  
> **Scope**: Station C of [`QC-500`](../QUALITY-CONTROL.md): every technical claim of one scenario, compared with sources that were opened.

---

## 1. Your Task

You receive one file, `claims.md`. It holds what a scenario teaches: attack steps, logs, processes, detection rules, picture texts and the sources it names. Decide for each claim whether a source you opened says the same.

You did not write this scenario. Assume that it contains at least one error until you have checked it. Do not read other files of the project, and do not ask the author what was meant.

---

## 2. How to Check

1. List the claims that can be wrong: event IDs, field names, API names, commands, flags, ports, dates, versions, CVE and technique IDs, actor names, hashes and the order of the steps.
2. Open the primary sources first: vendor documentation, the advisory, the original research. Use the sources the scenario names, and at least one that it does not name.
3. For each claim, write down the passage that confirms or contradicts it. Your own memory is not a source.
4. A claim you cannot find in any opened source is a defect, not a pass.
5. Values from the lab story, such as internal addresses, host names and process IDs, need no source. They must stay the same everywhere in the file.

---

## 3. Checks

| Check | Pass condition |
| :--- | :--- |
| `C1` Claims | Every technical claim is found in an opened source, with the passage noted |
| `C2` Log realism | Each sample log has the field names and structure of the real product |
| `C3` Order of events | The steps follow the order in the sources, and each step needs what the step before it produced |
| `C4` Detection rule | The rule parses, matches the malicious logs in the file and does not match the normal ones |
| `C5` Picture equals text | Picture texts, boards and tooltips say the same as the steps |

---

## 4. Severity

| Severity | Use it for |
| :--- | :--- |
| `S1` | The reader would learn something false |
| `S2` | The claim is misleading, unsupported or contradicts another part of the file |
| `S3` | Wording or formatting |

---

## 5. Your Answer

Answer with one JSON object and nothing else:

```json
{
  "reviewer": "<the name you were given>",
  "checks": { "C1": "fail", "C2": "pass", "C3": "pass", "C4": "pass", "C5": "pass" },
  "sources": [{ "url": "https://...", "passage": "<the sentence you relied on>" }],
  "defects": [
    {
      "check": "C1", "severity": "S1", "section": "step-2",
      "observed": "<what the file says>",
      "expected": "<what the source says, with its address>"
    }
  ],
  "closed": []
}
```

- `section` is `briefing`, `step-1`, `step-2`, and so on, `memory-forensics` or `package`.
- A check with a defect cannot be `pass`.
- Use `not-run` for a check you could not do, and say why in a defect.
- `closed` lists earlier defects, if you were given any, that you confirmed as repaired.
