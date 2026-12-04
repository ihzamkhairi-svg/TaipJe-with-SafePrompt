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

---

## Audit 0.7.0: Nilai Merentas Audiens Malaysia (2 Disember 2026)

**Pengarang:** CikguIK (ihzamkhairi-svg)
**Mod:** EGM Brainstorm (audit nilai merentas audiens, bukan pembaikan sakit yang diketahui)
**Status:** Draf untuk perbincangan pemilik — ditulis dalam Bahasa Melayu Malaysia, bahasa mudah.

---

### Overview (Ringkasan)

Audit ini menguji hipotesis: TaipJe 0.7.0 sudah selesa digunakan — apa lagi yang boleh buat seorang pengguna Malaysia (guru sekolah, pelajar universiti, kakitangan pejabat/kerajaan) memilih TaipJe berbanding menaip prompt secara manual? Tujuh lensa Goldfish (design critic, codebase details, zoom out, comprehension, implementation readiness, structural, inventive catalyst) menyiasat dalam mod BRAINSTORM. Semua tujuh lensa selesai; tiada lensa kosong.

Keputusan ringkas: nilai terbesar TaipJe bukan pada "prompt library" semata-mata, tetapi pada gabungan tiga janji yang tiada pesaing tempatan beri serentak: (1) semua-lokal, tiada akaun, tiada telemetry — sesuai PC sekolah berkongsi dan diurus IT; (2) semakan PII sebelum tampal, dalam konteks Malaysia (MyKad, TIN LHDN, plat kenderaan, nombor matrik); (3) kos sifar. Peluang silang-audiens yang paling murah dan paling luas ialah kandungan (templat pejabat), penemuan (onboarding) dan kejujuran skop (bahasa). Titik buta terbesar ialah: skrip bukan-Latin (Mandarin/Tamil) tidak betul-betul disemak walaupun panel berkata semakan lengkap; dan "Maklumat saya" serta nilai terakhir tidak masuk sandaran/eksport.

---

### Analysis (Analisis)

#### Apa yang sudah kuat (disahkan dalam kod)

- `/` berfungsi pada 12 laman AI; menu disusun ikut kekerapan guna (`content.js` `update()`); borang medan `{{...}}` dengan pratonton langsung; prefill "Maklumat saya" + nilai terakhir.
- SafePrompt: rules 7-sektor dalam `safeprompt.js` (MyKad bertanda/tanpa, TIN LHDN, nombor polis/tentera, no. sekolah, matrik, hakmilik tanah, plat kenderaan, akaun bank Luhn, NOKTA/RUKO/LP/SR, label borang rasmi), digabung model NER lokal melalui offscreen document. Penyamaran bermakna (`[MURID_1]` vs `[NAMA_1]` ikut konteks sekolah) dengan aliasing konsisten.
- Sandaran automatik lokal (`backup.mjs`): pilih folder sekali, 5 salinan bertarikh, status kegagalan jujur, tiada permission manifest baharu.
- Semua mesej ralat dalam BM yang manusiawi ("Draf anda masih di sini.") — jarang-jarang ada produk tempatan macam ini.
- 148 ujian lulus; pengesahan pemasukan teks (insertion verification) dengan fallback salinan manual — tahan laman AI yang tukar DOM.

#### Temuan silang-audiens (lensa design critic + zoom out)

1. **Audiens pejabat/kerajaan kurang templat.** Pakej sekolah (18) dan universiti (14) ada; pakej pejabat tiada. `/surat` dan `/minit` menampung sedikit, tetapi pengguna kerajaan (minit mesyuarat jabatan, e-mel rasmi BM, laporan mingguan, jawapan aduan, ucapan majlis) tiada titik masuk. Ini jurang nilai yang paling murah ditutup — corak `university-pack.mjs` (fail data + butang Manager) boleh disalin terus.
2. **Pengalaman pertama kali berbeza ikut audiens.** `initialState()` dalam `domain.mjs` memuatkan templat pendidikan sahaja; pelajar universiti dan kakitangan nampak RPH/kuiz pada `/` pertama mereka, kemudian perlu jumpa Manager untuk import pakej masing-masing. Guru dapati nilai serta-merta; dua audiens lain mesti mencari. Tiada satu skrin "siapa anda?" yang cadangkan pakej sesuai.
3. **Tiada penjelasan gerak isyarat `/` pada pemasangan baru.** Pengguna pasang extension, tiada apa-apa memberitahu "taip / dalam ChatGPT". Lensa comprehension: ini punca paling besar bagi "dipasang tapi tidak diguna" — terutama guru 55 tahun yang bukan teknikal. Semua tiga audiens menghadapi masalah sama.
4. **Kos pelan percuma = nilai kitar semula prompt.** Pelajar Malaysia atas tier percuma terhad kuota. Satu prompt baik yang boleh guna semula = kurang mesej dibazirkan pada cuba-cuba. Ini hujah jualan sedia ada yang belum ditulis di mana-mana dalam produk (zoom out).

#### Titik buta daripada luar (lensa codebase details + comprehension + inventive)

1. **Skrip bukan-Latin tidak betul-betul disemak.** Semua rules `safeprompt.js` berorientasi skrip Latin dan label BM/English; model NER dilatih data Indonesia. Pengguna Cina sekolah SJKC atau India yang menampal teks Mandarin/Tamil: `scan()` balik `complete:true` dengan sifar temuan — panel berkata "lengkap" walau apa-apa nama Cina/Tamil tidak dikenal pasti. Dalam negara tiga bahasa ini isyarat selamat palsu (false-safe signal), bukan hanya ketidakstepatan.
2. **"Maklumat saya" dan nilai terakhir tidak masuk eksport/sandaran.** `exportLibrary()` dalam `domain.mjs` hanya bawa koleksi prompt; kunci `taipjeMyInfo` dan `taipjeLastValues` dalam `chrome.storage.local` tidak disandarkan (`backup.mjs` guna `exportLibrary`). Komputer rosak = koleksi selamat (ada folder sandaran) tetapi usaha menaip maklumat diri hilang senyap. Bercanggah dengan kekangan "data pengguna mesti selamat merentas perubahan".
3. **Kemas kini templat tidak sampai kepada pengguna sedia ada.** `initialState()` hanya jalan pada pemasangan pertama; import pakej melangkau pintasan yang sudah ada. Bila pakej sekolah/universiti ditambah baik dalam versi baharu, pengguna lama kekal dengan versi lama selamanya tanpa notis. Pemilik-pembangun tidak akan perasan kerana baginya koleksi sentiasa segar.
4. **PC sekolah berkongsi satu profil Chrome.** `chrome.storage.local` ikut profil; dua guru satu profil = satu koleksi bercampur, satu folder sandaran. Bukan bug, tetapi realiti sekolah Malaysia yang tidak pernah dinyatakan dalam UX (tiada amaran atau nasihat "komputer berkongsi").
5. **Label toggle "SafePrompt" bahasa Inggeris dalam UI BM.** Kecil, tetapi satu-satunya kawalan keselamatan pengguna diberi nama yang separuh difahami oleh pengguna bukan teknikal.
6. **Model 11.5 MB pada PC lama.** Offscreen dimuatkan bagi setiap semakan pertama; sekolah dengan Chrome 116 dan RAM 4GB mungkin rasa lambat pertama kali. Tiada isyarat "sedang muatkan model — mungkin ambil masa".

#### Kos (lensa implementation readiness + structural)

- **Sangat murah (data/kandungan sahaja):** pakej templat pejabat; subtitle BM pada toggle; baris "semakan ini untuk teks BM/English" dalam panel; nota "komputer berkongsi" dalam Manager.
- **Murah (UI kecil):** skrin onboarding pilihan audiens (guru/pelajar/pejabat) yang cadangkan pakej; panduan gerak isyarat `/` pada kali pertama.
- **Sederhana (sentuh domain):** penghantaran kemas kini pakej (medan versi templat, langkau hanya jika pintasan sama-versi); eksport opt-in yang sertakan Maklumat saya (perlu keputusan schemaVersion — lihat Alternatif).
- **Mahal / ditolak:** rules + model bahasa Mandarin/Tamil (kos data dan pengesahan sangat besar); profil berasingan per-audiens; pemprosesan teks >20,000 aksara berperingkat; sebarang awan/sinkronisasi.

#### Sintesis inventive (kontradiksi dan penyelesaian)

- **Semua-lokal vs. daya tahan data.** Semakin banyak data lokal bernilai (Maklumat saya), semakin besar kerugian senyap bila komputer berubah. Penyelesaian: "privasi secara lalai, portabiliti secara pilihan" — eksport kekal prompt-sahaja secara lalai; satu kotak pilihan jelas ("sertakan Maklumat saya — hanya nilai taip sendiri") memindahkan keputusan kepada pengguna. Tiada permission, tiada rangkaian.
- **Kejujuran vs. kepercayaan.** Janji "semakan lokal" berdiri atas kepercayaan, tetapi panel memberi isyarat selamat palsu pada skrip bukan-Latin. Penyelesaian termurah bukan engine baharu — sebaris keterbukaan dalam panel mengenai skop bahasa. Kejujuran lebih murah daripada keupayaan, dan menjaga janji utama produk.
- **Satu koleksi, banyak topi.** Pengguna yang sama mungkin guru, pelajar separuh masa dan setiausaha jawatankuasa. Jangan bina mod berasingan (YAGNI); konvensyen pintasan sebagai ruang nama (`/rph-*`, `/fyp-*`, `/pej-*`) + kategori sedia ada memadai; dokumentasikan sahaja konvensyen ini dalam pakej baharu.

**Hasil Akhir Ideal (IFR):** seorang pengguna Malaysia apa pun topinya, buka ChatGPT pada PC sekolah 5 tahun lepas, taip `/`, jumpa prompt sesuai bidangnya dalam dua saat, tampal tanpa nama murid/klien, dan semua itu tanpa akaun, tanpa kos, tanpa data keluar dari peranti — dan bila komputer itu mati, tidak satu huruf usahanya hilang.

---

### Goals vs Non-Goals (Matlamat vs Bukan Matlamat)

**Matlamat (cadangan untuk 0.8.0, tertakluk kelulusan pemilik)**

1. **Pakej Pejabat Malaysia** (templat data-sahaja, corak `university-pack.mjs`): minit jabatan, e-mel rasmi, laporan mingguan, jawapan aduan, ucapan. Silang-audiens: kakitangan mendapat titik masuk; guru pentadbir dan pelajar latihan industri turut guna.
2. **Onboarding pilihan audiens + panduan `/`**: kali pertama buka Manager, tanya "Anda guru / pelajar / pejabat?" dan cadangkan pakej; satu baris besar mengajar gerak isyarat `/`. Silang-audiens penuh.
3. **Kejujuran skop bahasa dalam panel SafePrompt**: baris kecil "Semakan meliputi teks BM/English (aksara Latin). Teks lain (cth. Mandarin/Tamil) tidak disemak sepenuhnya." Kos hampir sifar; menjaga kepercayaan.
4. **Eksport opt-in Maklumat saya** (keputusan schemaVersion berasingan — lihat Alternatif 3).
5. **Mekanisma kemas kini templat** supaya pakej baik pulih sampai kepada pengguna lama (paling ringkas: dialog "2 templat pakej sekolah dikemas kini — tambah?" yang guna pintasan baharu, bukan menimpa).

**Bukan Matlamat**

1. Sokongan pengesanan Mandarin/Tamil (engine baharu) — terlalu mahal sekarang; cukup dengan keterbukaan skop.
2. Sinkronisasi awan, akaun, atau sebarang endpoint/rangkaian baharu — kekangan pemilik, dan reka bentuk penyelesaian konflik belum wujud.
3. Mod UI berasingan per audiens atau sistem profil berbilang pengguna — kompleksiti tanpa bukti keperluan.
4. Pemeterapan telemetry atau analitik penggunaan berpusat untuk "mengukur nilai" — stat `uses` per-prompt sedia ada memadai dan kekal lokal.
5. Peningkatan model NER (Stage B terdahulu) — masih terikat pengesahan data 264 contoh, audit lesen dan kelulusan pemilik.
6. Sebarang langkah penerbitan Web Store tanpa arahan eksplisit pemilik.

---

### Alternatives Weighed (Alternatif yang Ditimbang)

1. **Bina pakej pejabat vs. tunggu permintaan.** Menunggu bermakna audiens ketiga kekal sebagai penyokong pasif; membinanya murah (fail data + satu butang Manager, sifar coupling baharu kerana corak sama sudah wujud). Diterima — dengan pegangan struktur: pakej kekal data-sahaja, tiada logik dalam fail templat.
2. **Onboarding penuh (wizard berbilang langkah) vs. satu pilihan + satu baris.** Wizard menimbang UX dan berisiko ganggu; satu pilihan audiens + cadangan pakej + baris "taip / di laman AI" menutup 90% keperluan penemuan. Pilih yang ringkas.
3. **Sertakan Maklumat saya dalam eksport lalai vs. opt-in vs. tidak.** Lalai menjejaskan janji "eksport = koleksi prompt sahaja" dan sebarang perkongsian fail ekspor membocorkan data diri secara tidak sengaja (guru hantar fail sandaran kepada rakan sekerja). Diterima: opt-in dengan label jelas; menuntut kenaikan `schemaVersion` kepada 2 bersama rancangan migrasi (baca-versi-lama) — keputusan pemilik, jangan dilakukan dalam gelap.
4. **Keterbukaan skop bahasa vs. senyap.** Senyap mengekalkan ilusi keupayaan; keterbukaan menjaga kepercayaan pada kos satu baris teks. Diterima keterbukaan. (Alternatif mahal — engine bahasa baharu — ditolak.)
5. **Kemas kini templat melalui pintasan baharu vs. menimpa versi sedia ada.** Menimpa melanggar prinsip "rekod pengguna tidak ditimpa" dalam `domain.mjs`. Diterima: templat baik pulih datang sebagai pintasan baharu (cth. `/rph-struktur-2`) atau dialog tambah, kekal selamat dengan import sedia ada.
6. **Amaran "komputer berkongsi" vs. tiada.** Realiti sekolah; satu nota dalam Manager (bukan pop-up) cukup. Diterima sebagai nota statik.

---

### Key Decisions & Staging (Keputusan Utama & Perancangan)

**Keputusan untuk pengesahan pemilik (CikguIK) sebelum fasa reka bentuk (egm-draft):**

| # | Keputusan | Cadangan |
|---|---|---|
| D9 | Bina Pakej Pejabat 0.8.0? | Ya — fail data + butang Manager, 8–12 templat BM rasmi |
| D10 | Onboarding pilihan audiens di Manager? | Ya — satu dialog pertama kali: guru/pelajar/pejabat + panduan `/` |
| D11 | Baris keterbukaan skop bahasa dalam panel SafePrompt? | Ya — teks tetap pendek, BM |
| D12 | Eksport opt-in "Maklumat saya" (perlu schemaVersion 2 + migrasi)? | Ya, tetapi sebagai kerja berasingan dengan rancangan migrasi bertulis; bukan dalam gelap |
| D13 | Mekanisma kemas kini templat (pintasan baharu vs dialog tambah)? | Dialog tambah dengan pintasan baharu; jangan timpa rekod pengguna |

**Staging:**

- **Langkah 1 (termurah, silang-audiens terluas):** Pakej Pejabat + baris skop bahasa + subtitle BM toggle. Ujian: suite 148 kekal hijau + ujian baharu untuk import pakej.
- **Langkah 2:** Onboarding audiens + panduan `/` (UI Manager sahaja, tiada perubahan domain).
- **Langkah 3:** Kemas kini templat (D13) — ujian import dengan pintasan berulang.
- **Langkah 4 (berasingan, keputusan D12):** schemaVersion 2 untuk eksport Maklumat saya opt-in; wajib disertai rancangan migrasi baca-v1 dan ujian TDD.
- **Ditunda (pintu pemilik):** sebarang bahasa bukan-Latin, awan, penerbitan Web Store, fine-tune model.

**Status pengulas:** 7 lensa selesai (design critic, codebase details, zoom out, comprehension, implementation readiness, structural, inventive catalyst — mod BRAINSTORM, masing-masing dengan penemuan). Lensa inventive mengesahkan tiga kontradiksi sebenar dengan penyelesaian (di atas).
