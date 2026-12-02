# Concepts Brief — TaipJe Next Improvements: Backup & SafePrompt Accuracy

**Author:** CikguIK (ihzamkhairi-svg)
**Date:** 2026-12-02
**Mode:** EGM Brainstorm (upstream concept ideation, pre-design)
**Status:** Draft for owner discussion — this brief may use English; it will be discussed with the owner in Malay.

---

## Overview

This brief stress-tests the anchored hypothesis for the next improvements to TaipJe with SafePrompt (Chrome MV3 extension, Bahasa Melayu, target users Malaysian teachers, version 0.1.30). The hypothesis proposes two independent tracks:

- **Track 1 — Collection backup to survive computer changes.** Stage 1: automatic local backup via the File System Access API with runtime feature detection (Chrome 122+ auto-backup; Chrome 116-121 gets an update advisory plus the existing manual export). Stage 2 (deferred, opt-in): Google Drive backup for school-managed profiles, requiring owner approval and privacy disclosure changes.
- **Track 2 — SafePrompt detection accuracy.** Stage A: Malay context rules in `safeprompt.js`, each sensitive pattern paired with an allow-pattern test to avoid over-flagging. Stage B (separate project, owner approval): fine-tuning the local NER model after the 264-example synthetic library in `research/safeprompt-my-library` is human-adjudicated.

Seven Goldfish brainstormer lenses reviewed the concept in parallel (design critic, codebase details, zoom out, comprehension, implementation readiness, structural, inventive catalyst). All seven completed. Their findings were deduplicated and synthesized below.

**One factual correction survives everything else:** the concept names `showSaveFilePicker` and says the user "picks a folder once". These two statements are mutually exclusive. `showSaveFilePicker` returns a single file handle; folder-destination snapshots require `showDirectoryPicker`. Additionally, both pickers have existed since Chrome 86 — what Chrome 122 added is *persistent permissions* ("Allow on every visit") for granted handles. The correct gating signal is capability + permission-state detection, not a version-number comparison. This correction changes Stage 1's architecture but not its intent.

---

## Analysis

### Track 1 — Local backup (Stage 1)

**What exists today (verified in code):**

- `domain.mjs` `exportLibrary(state)` already produces a validated, import-compatible snapshot: `{app:'TaipJe', schemaVersion:1, categories, exportedAt, prompts}` with full record shape (title, shortcut, body, deleted, category).
- `manager.mjs` `$('export').onclick` performs manual export via `Blob` + `URL.createObjectURL` + anchor download — no user gesture requirements beyond the click, works on every supported Chrome version including 116.
- Restore already exists: the import path (`parseImport` + `importPlan` + `confirm-import` dialog) validates, skips duplicate shortcuts, and never overwrites existing data.
- Storage is a single key `taipjeLibrary` under `chrome.storage.local`, wrapped by `createRepository` with a serialized read/mutate queue and `revision`-based optimistic concurrency (version mismatch errors are already user-facing in Bahasa Melayu).

**What the reviewers established:**

1. **API correction (Blocker-class for the concept text, trivial to fix):** use `showDirectoryPicker()` for a folder destination, or `showSaveFilePicker()` if the product decision is a single backup file. Detection should be: `'showDirectoryPicker' in window` **plus** re-requesting permission and checking `permission.state === 'granted'` after browser restart — the Chrome 122 feature is persistent permission, not picker existence. Chrome 116-121 users can still use the picker; they would just re-grant permission each session (or, more practically, stay on manual export).

2. **Execution-context constraint (Major):** MV3 service workers and content scripts cannot present pickers — `showDirectoryPicker` requires a top-level window with transient user activation. Auto-backup therefore has three possible homes: (a) manager/popup page only, with backup triggered on page open plus debounce; (b) a background schedule that *queues* a write but must surface a notification to open a page if permission lapsed; or (c) a spike to confirm whether the service worker can write to an already-granted handle without re-prompting. Option (c) must be time-boxed; if it fails, (a) is the honest fallback. The concept does not state this decision.

3. **Privilege-persistence mismatch (Major):** a persistent directory handle survives browser restarts until the user revokes it. If backup writes happen silently in the background, the user may forget a folder on a shared computer remains writable by the extension. The brief must mandate: visible "last backup" state in the Manager UI (already planned), one-click permission revocation ("Lupakan folder sandaran"), and human-readable backup filenames (`taipje-sandaran-YYYY-MM-DD.json` — the manual export naming already sets this convention).

4. **Backup cadence and conflict (Major):** "automatic backup after import/save" needs a written policy: debounce interval, what happens on write failure (file locked by another program, folder renamed/deleted, disk full), and retention (keep N most recent files or overwrite one). Chrome may also evict `chrome.storage.local` under storage pressure — that is the primary risk backup exists to mitigate, so the failure path (backup failed banner + manual export reminder) is not optional. Test as TDD cases, not post-hoc.

5. **Schema-change coupling (Blocker-class for owner constraint):** the owner constraint "user collection data must survive schema changes (backup + migration plan required)" is not satisfied by snapshots alone. Snapshot format is schemaVersion 1 forever if the backup tooling writes raw `exportLibrary` output; a future schemaVersion 2 that cannot restore a v1 backup violates the constraint. Required: backups must embed `schemaVersion` (they do today), restore must accept *oldest supported* version and migrate forward, and `validateState`'s hard failure message ("Simpanan tidak dapat dibaca...") must never be the restore dead-end for a legitimate older backup. Migration logic lives in `domain.mjs` next to the existing validators so the import path (manual and backup-restore) shares one code path.

6. **Privacy posture (verified compatible):** File System Access writes stay local; no new manifest permissions are needed (picker APIs are permission-gated at runtime, not in the manifest). The all-local posture is preserved. Stage 2 (Google Drive) does require `identity` permission, `oauth2` client id, remote endpoints, privacy.html and Web Store data-use disclosure changes — all correctly deferred behind explicit owner approval, consistent with `CHROMEWEBSTORE.md`'s current "No data collection / no transmission" certification which would have to be amended if Stage 2 proceeds.

### Track 1 — Stage 2 (Drive), deferred

Reviewers converged: keep deferred. Beyond permission/disclosure changes, Drive sync introduces multi-device conflict (two computers, one Drive file), token expiry on school-managed profiles (the very users it targets), and quota errors — none solvable with the current single-key, revision-based repository without a merge strategy design. The concept already treats this as opt-in and owner-approved; the brief only adds that a conflict/merge design must exist before Stage 2 leaves the concept stage. YAGNI lens: solve Stage 1 well first; the export file it produces is already portable to Drive manually (teacher can drag the JSON to Drive today, zero code).

### Track 2 — SafePrompt accuracy

**What exists today (verified in code and research):**

- `safeprompt.js` (113 lines, dense): label-driven name detection with title/dot/abbreviation trimming, one-line CSV/TSV table scanning with header-shape gating, prose context patterns (`murid bernama`, `alamat:`, typed `record()` labels for financial/health/education/family), field-matching from the form wizard, overlap resolution with a priority ladder (secret > explicit field > id > rest), and Malay warnings.
- `ai-core.mjs` `mergeFindings(rules, ai)` — rules are seeded first and model findings are appended only when non-overlapping. The concept's claim "rules take priority over model findings" is **accurate as written in code**.
- `personSpans` already implements several allow-lists to suppress model false positives: table header rows, `kad pengenalan:` label ranges, `kelas` ranges, calendar words, `mesyuarat jawatankuasa` phrases, email labels, and a list of common label keywords followed by `:`.
- 104-test regression suite (counted; includes safety.test.mjs pairs like "Poster kesedaran asma" allow vs "Nama murid: Nur Aina\nMenghidap asma" review).
- `research/safeprompt-my-library`: 264 synthetic examples, `synthetic_draft`, **not adjudicated**; baseline 174/288 privacy targets found, 86 extra matches, 18/119 allow-case intrusions, 12/145 review-case misses. FINDINGS.md explicitly warns: all current splits are exposed; build a blind set before claiming improvement.
- Model: `ner-pii-indonesian-mini` (~11.5MB), runs in the offscreen document with a bounded queue (max 3, 30s timeout), person-type only; model license is MIT but upstream teacher/training-data rights are not fully audited.

**What the reviewers established for Stage A (rules):**

1. **The paired allow-test discipline is the strongest part of the concept (all lenses agreed).** It directly encodes the project's documented failure mode — "detection must not flag meeting titles, class names, generic topics" — as executable regression. Mandate: every new sensitive pattern merges with an allow-pattern test in the same commit; CI/test run fails without the pair. Existing tests already model this pattern (`safety.test.mjs` pairs); extend it.

2. **Priority asymmetry is the main over-flagging hazard (Major):** rules win over model findings in `mergeFindings`, but rules never yield to *allow-context*. A new prose rule like "RPH-style sentence with student name" can *create* false positives the model's existing suppressors (`personSpans` nonPersonRanges, classRanges) were built to remove — and because rules take priority, the suppression never gets a chance. Mitigation requirement: each new rule must define both a trigger context *and* its exclusion set, and the allow-pair test must reuse the exact phrases already suppressed elsewhere (Kelas 1 Ibnu Sina, MJKD titles, calendar dates) so rule/model layers stay consistent instead of drifting in opposite directions.

3. **The two-file duplication is a maintenance trap (Major, structural lens):** rules for the same concept now live in `safeprompt.js` (rules engine) and `ai-core.mjs` `personSpans` (model suppressors) — e.g., table headers and `kelas` patterns are implemented twice, slightly differently (`safeprompt.js` `cells()` parser vs `personSpans`'s simpler `split(/[\t;,|]/)`). Every Stage A rule change risks desynchronizing the two. Mitigation requirement: extract a shared allow-context/context-marker module imported by both, or at minimum add cross-layer tests that assert the two layers agree on the shared phrases. Note the surrounding codebase deliberately avoids new abstractions; propose the extraction only for genuinely shared constants, not a rule framework.

4. **Accuracy claims need a blind-set protocol (Blocker-class for Stage B, Major for Stage A):** the library's own documentation states all splits are exposed and the baseline numbers are diagnostic, not product accuracy. Before *any* accuracy claim (even for rules), the brief must adopt the FINDINGS.md path: adjudicate the draft, freeze an unseen test set, then measure. For Stage A specifically, the 104-test suite plus the library's allow pairs are the regression net — but they measure regressions, not improvements; a small adjudicated blind set is needed to claim "fewer false positives" credibly.

5. **Stage B overfitting risk is real but overstated as a blocker (zoom-out + implementation-readiness lenses):** 264 examples is small, but the concept's own constraints are the right guardrails: human adjudication first, offline training, rollback (keep old model/weights), blind-set validation before integration, and owner approval. The unpriced item is *effort*: adjudication of 264 examples in Malay by a domain-aware human is hours of careful work, and the FINDINGS.md recommended path (1,000–3,000 adjudicated sentences as a realistic target) means Stage B's real cost is data, not training. Also unresolved per FINDINGS.md: license audit of upstream teacher data before fine-tuning; the extension's bundled MIT model does not by itself grant rights to upstream training scripts/data.

6. **UX honesty requirement (comprehension lens):** the review panel already tells users detection can miss things. New rules will change panel-appear frequency (more rules → more panels). The brief should state a target *user-visible* metric direction (e.g., no increase in panels on allow-library examples while catching the documented misses: prose names, guardian/teacher names, health-in-prose) so "accuracy" has a definition the owner can evaluate in Malay: "kurang gangguan pada contoh selamat, lebih tangkapan pada contoh sensitif".

### Inventive synthesis (contradictions and resolutions)

The inventive catalyst lens found two genuine contradictions, both resolvable with existing patterns:

- **Contradiction 1 — durability vs. zero ongoing user effort:** teachers must never lose data (backup after every change) but must not be nagged (permission prompts, dialogs). Resolution via *Beforehand Cushioning + Blessing in Disguise*: the persistent handle is the cushion; every backup *failure* (folder gone, permission lapsed) is converted into the planned "Last backup X days ago" reminder signal rather than a silent loss. Secondary trade-off: a failure-detection path to design and test; reminder copy must be actionable ("Buka folder sandaran" button, not just a warning).
- **Contradiction 2 — accuracy vs. intrusion:** more detection patterns vs. fewer false panels. Resolution already half-built in the codebase: rules + model suppression layers compose (rules catch typed formats; model + suppressors handle names; context warnings instead of hard masking for ambiguous records). Stage A should extend the *warning* channel (existing `warnings` array) for medium-confidence context patterns and reserve *masking* findings for high-confidence labeled formats — the codebase already does exactly this split (`record()` labels mask; `kelas + nama` only warns). Secondary trade-off: warnings are ignorable; a user ignoring warnings repeatedly needs the panel's "always review" affordance, not more aggressive masking.

**Ideal Final Result (IFR):** the teacher's collection survives any computer change with zero thought (backup exists, is current, is restorable by the existing import button), and SafePrompt opens its panel exactly when a Malay education-context record is present and stays silent otherwise — with both properties verifiable by automated paired tests and an adjudicated blind set, all local, no new permissions.

---

## Goals vs Non-Goals

**Goals**

1. **Track 1 Stage 1 (this iteration):** automatic local JSON backups of the collection to a user-chosen folder, using the existing `exportLibrary` snapshot format, with capability-based feature detection, visible last-backup state in Manager, a defined failure/reminders path, and restore via the existing import flow — including older-schema backups (migration plan for schemaVersion changes).
2. **Track 2 Stage A (this iteration):** new Malay context rules in `safeprompt.js` for documented miss classes (names in prose with context markers, RPH-style sentences, guardian/teacher labels), each paired with an allow-pattern test; consistent allow-contexts between rules and model suppressors; regression-green 104+ test suite.
3. **Both tracks:** preserve the all-local privacy posture, no new manifest permissions, no telemetry, no real student data in QA, and every accuracy/backup claim backed by an automated or blind-set measurement.

**Non-Goals**

1. Google Drive backup (Stage 2) — deferred, opt-in, owner approval; conflict/merge design does not exist yet. Interim: the export file is manually draggable to Drive.
2. NER model fine-tuning (Stage B) — separate project; blocked on human adjudication of the 264-example library, a license audit of upstream training data, a blind test set, and explicit owner approval.
3. No schemaVersion bump in this iteration; only the migration *plan* (restore-old-backup path) is designed now.
4. No new permissions, endpoints, models, telemetry, or costs of any kind without owner sign-off.
5. No Web Store/website publication steps without explicit owner instruction (per `CHROMEWEBSTORE.md`, screenshots and dashboard status also pending separately).
6. No multi-device sync architecture, no rewrite of the single-key storage repository, no general rule-engine framework.

---

## Alternatives Weighed

1. **Manual export only (status quo) vs. File System Access auto-backup.** Status quo works everywhere but relies on the teacher remembering; the documented owner motivation ("survive computer changes") makes forgetting the failure mode. Rejected status quo, accepted Stage 1 with the corrections above.
2. **`showSaveFilePicker` (single file) vs. `showDirectoryPicker` (folder).** Single file is simpler (no retention policy, no folder listing) but overwrites the only backup and hides history; folder keeps dated snapshots (`taipje-sandaran-YYYY-MM-DD.json`) at the cost of a retention rule. Concept text conflated them; folder matches the stated intent ("user picks folder once"). Recommend folder + keep-last-N (N small, e.g., 5) to bound clutter. This is a product decision to confirm with the owner.
3. **Version-number gating (Chrome 122+) vs. capability/permission-state detection.** Version gating would falsely deny Chrome 116-121 users a *working* picker path (pickers exist since Chrome 86; 122 only added persistent grants) and falsely promise Chrome 122+ users persistence (revocation, Incognito, and policy can still break it). Capability detection with a graceful "re-grant" path plus the update advisory as a *recommendation* (not a gate) is the honest design. Recommended.
4. **Backup write from service worker vs. manager/popup page.** SW cannot prompt and its handle-write capability without re-grant needs a time-boxed spike; manager-page-triggered backup (on open + debounce after changes) is guaranteed to work today. Recommended: build the page-based path first, spike the SW path only if silent scheduled backups are deemed essential by the owner.
5. **Extend rules (`safeprompt.js`) vs. fine-tune model now.** Rules are local, testable, reversible, zero-cost, and target the documented miss classes directly; the model path is blocked on adjudication and licensing anyway. Stage A rules first is correct — matches both the codebase architecture and the FINDINGS.md recommendation ("rules untuk format tepat + model nama + polisi konteks").
6. **Hard masking for all new patterns vs. warnings for medium-confidence context.** Hard masking risks the over-flagging failure mode; the codebase's existing split (labeled formats mask, ambiguous context warns) resolves it. Recommended: extend the warnings channel for Stage A's prose-context patterns unless a pattern is label-anchored.
7. **Shared allow-context module vs. duplicated patterns in the two layers.** Full extraction adds coupling to a deliberately dependency-light codebase; pure duplication desynchronizes. Middle path: shared *constant lists* (phrases, label keywords) imported by both `safeprompt.js` and `ai-core.mjs`, plus cross-layer agreement tests.

---

## Key Decisions & Staging for Next Steps

**Decisions to confirm with the owner (CikguIK) before design (egm-draft):**

| # | Decision | Recommendation |
|---|---|---|
| D1 | Backup destination: folder (`showDirectoryPicker`, dated snapshots, keep-last-N) or single file | Folder, keep-last-5 |
| D2 | Backup trigger: on Manager open + debounced after changes (page-based), or silent scheduled (requires SW spike) | Page-based first; SW spike only if owner wants silent backups |
| D3 | Chrome 116-121 message: advisory recommendation or hard fallback to manual export | Advisory + manual export always available; never gate on version number |
| D4 | Stage A medium-confidence patterns: warnings vs. masking | Warnings for prose context; masking only for label-anchored patterns |
| D5 | Whether a small adjudicated blind set is prepared during Stage A (needed for any accuracy claim) | Yes — reuse the library's adjudication workflow on a frozen subset |

**Staging:**

- **Step 1 (Track 1 Stage 1 — design then implement):** design doc covering: picker choice + capability/permission detection; backup trigger and debounce; failure modes (folder moved/locked/permission revoked) and the "Last backup X days ago" reminder wiring; retention policy; backup format = `exportLibrary` output with `schemaVersion`; restore path = existing import + a written migration plan for future schema versions (oldest-supported-version rule); TDD cases for each failure mode; no new permissions. Verification: tests + manual check on Chrome 116, 121, and current Chrome.
- **Step 2 (Track 2 Stage A — parallel, independent):** enumerate miss classes from FINDINGS.md priorities (prose names with context markers, guardian/teacher labels, RPH-style sentences, health-in-prose); implement rules with paired allow-tests reusing the documented allow phrases; keep rules/model allow-contexts consistent (shared constant lists + cross-layer tests); extend the warnings channel per D4. Verification: full 104+ suite green, library allow-pairs show no new intrusions.
- **Step 3 (measurement gate):** small adjudicated blind set; record before/after intrusion-and-miss counts; present numbers to owner in Malay with the standing caveat that detection is assistance, not verification.
- **Step 4 (deferred, owner-gated):** Stage 2 (Drive) needs a conflict/merge design + privacy disclosure amendments; Stage B (model fine-tune) needs adjudication, license audit, blind set, owner approval — per this brief and FINDINGS.md, both are separate projects, not extensions of Steps 1-3.

**Open questions carried into the design phase:**

1. Can the MV3 service worker write to a persistently-granted directory handle without a new prompt? (Time-boxed spike; assume "no" until proven.)
2. Does `chrome.storage.local` eviction under disk pressure present any observable signal the extension can catch, or must the reminder cadence alone carry that risk? (Design-time research; no telemetry allowed.)
3. What is the oldest backup schemaVersion the restore path must accept, and where does forward migration code live? (Design decision with D1.)
4. For Stage A, which specific allow-phrases beyond the existing suppressor lists (calendar words, MJKD, `kelas` patterns) need shared constant extraction first?

**Reviewer status:** all 7 lenses completed (design critic, codebase details, zoom out, comprehension, implementation readiness, structural, inventive catalyst — each run in BRAINSTORM mode). No lens returned "no findings"; the inventive catalyst confirmed two genuine contradictions with resolutions (above).

---

## Addendum (2 Disember 2026, lepas Build Week): Panel Penyamaran Berperingkat

Semasa UAT 0.2.x–0.6.0, pemilik menghargai nilai UX penyamaran berperingkat.
Rekod penuh reka bentuk di bawah untuk fasa selepas Build Week (cadangan 0.7.0).

### Konsep

Setiap penemuan dalam panel semakan menjadi baris boleh laras (bukan textarea
kosong tunggal). Tiga tahap per penemuan:

| Tahap | Nama | Nombor | Kebaikan |
|---|---|---|---|
| Penuh (lalai) | `[MURID_1]` | `[TELEFON_1]` | Paling selamat |
| Ringkas | `Ahmad F.` | `012-3***789` | AI faham struktur tanpa identiti |
| Nyata | `Ahmad Faiz bin Roslan` | `012-3456789` | Item yang anda tahu selamat |

Kawalan per baris: label boleh taip (tukar `[MURID_1]` → `[PEMAIN_1]`, semua
rujukan bertukar serentak melalui aliasing sedia), ungroup (dua kejadian =
dua orang), cip sumber (`rule: patronimik` / `label: Nama murid` / `model NER`).
Textarea "Selepas penyamaran" kekal kemas kini langsung; butang "Sunting teks
terus" kekal sebagai mod bebas.

### Asas sedia ada (0.4.3–0.6.0)

Label per-penemuan, aliasing konsisten (orang sama = placeholder sama), label
bermakna (`[NOMBOR_LAPORAN_1]`), NAMA/MURID ikut konteks — semuanya sudah
dalam rantaian data `scan()` → `mask()`. UI sahaja yang belum.

### Kos & risiko

Pembinaan semula panel `safety-review.js`, ujian DOM + aksesibiliti (fokus
papan kekunci + pembaca skrin, ikut audit UI fefc693). Anggaran satu sesi
penuh + satu pusingan UAT. Risiko: panel semasa sudah lulus UAT; perubahan
berisiko pecahkan aliran hijau — sebab ia ditunda hingga selepas Build Week.

### Keputusan menunggu pemilik

| # | Keputusan |
|---|---|
| D6 | Tahap Ringkas: format nama (initials?) dan nombor (sensor tengah?) — perlu contoh sebenar guru |
| D7 | Tahap Nyata: perlu pengesahan kedua (klik "saya tahu item ini selamat") atau terus? |
| D8 | Susunan baris: ikut kedudukan dalam teks, atau dikumpulkan ikut jenis? |
