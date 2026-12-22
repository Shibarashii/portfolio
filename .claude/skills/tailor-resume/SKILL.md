---
name: tailor-resume
description: Tailor one of Seanrei's one-page resumes to a job posting. Rewrites every Experience, Leadership and Project item in the style the posting rewards (process, outcome, product or balanced), uses the posting's own keywords where they are true, and keeps every claim to what the CV records. Use when Seanrei pastes or links a job posting and asks to tailor, make or adjust a resume for it, or asks to improve how resume items or project descriptions are written.
---

# Tailor a resume to a job posting

A resume item should read as the strongest reason to hire Seanrei for this posting. It should not be a list of features or duties. Pick the style that this posting rewards, write each item in it, and leave the small details for the CV and the interview.

## Ground rules

- **The CV is the only source of facts.** That is `curriculum_vitae/src/SeanreiEthan_Valdeabella_CV.tex`. Never invent a number, user count, tool or result. If the posting asks for something the CV lacks, say so in the report. If Seanrei then supplies a new fact, it goes into the CV first and the resume second.
- **Never claim .NET Core.** The C# projects target .NET Framework 4.7.2.
- **Never name the client or school behind the Thesis Proposal Reviewer.** The project is called "Thesis Proposal Reviewer" everywhere.
- **Write in plain language.** No emojis. No filler such as "leveraged", "spearheaded", "passionate", "cutting-edge", "robust" or "seamless". "Scalable" is fine only next to the evidence for it. Specific words beat impressive ones.
- **Don't commit.** Stop after the build and ask.

## Steps

### 1. Read the posting

Pull out:
- **Must-haves and nice-to-haves.** Note the exact words the posting uses (for example "REST APIs", "CI/CD", "Next.js"), not your own synonyms.
- **What the posting values.** Look at what it repeats and what its verbs stress: users and shipping, results and metrics, or methods and quality. This decides the style in step 4.
- **Knockout items:** years of a technology, location, work authorization, shift or degree. Applicant tracking systems filter on these through screening questions. Don't hide gaps in the resume. List them in the report, with the honest answer.

### 2. Pick the base resume

Start from the existing resume in `resumes/<focus>/` that is closest to the posting. If the focus is new, make a new folder named by the conventions in CLAUDE.md (`resumes/<focus>/SeanreiEthan_Valdeabella_<Role>_Resume.tex`), copy the nearest resume into it, and add a line to the CLAUDE.md Layout section. If it is unclear whether to edit or make a new one, ask.

### 3. Choose the items

- **Projects:** use two or three. Rank the CV's projects by how well each one proves the posting's must-haves. If Seanrei named which projects to use, use those.
- **Order:** put the most relevant project first. In the Skills section, list the posting's technologies first.
- **Keep or drop:** Experience and Leadership stay unless Seanrei says otherwise. Drop whatever doesn't fit on one page, least relevant first.

### 4. Pick a style for each item

Pick a style for each item, not one for the whole resume. Then check it against the item's facts: an item with no numbers in the CV can't be outcome-based.

| Style | When the posting stresses | Bullet shape |
|---|---|---|
| **Product** | users, product sense, shipping features, ownership, startups, "product engineer" | 1. What it is and who it's for. 2. What it does for them: the job it takes off their hands. 3. How it was built and shipped. |
| **Outcome** | results, performance, data, machine learning, metrics, "impact" | Lead with the result and its number, then how it was reached. One result per bullet. |
| **Process** | methods, testing, QA, Agile, the software life cycle, research, regulated or enterprise work, teamwork | The steps taken, in order (designed, built, tested, deployed), naming the practice used at each step (code review, unit tests, pass rules set before testing). |
| **Balanced** | a general posting, or a mix of the above | One bullet each: what it is and who it's for, the strongest result, and how it was built. |

The same styles apply to Experience and Leadership. Product-based there means what the team or system delivered. Process-based means how the work was done.

### 5. Write the bullets

- **Lead with the strongest point.** Recruiters skim a resume in seconds: titles, dates, education, then keywords. So the first words of each bullet must carry its point. Start with a strong past-tense verb.
- **Use a cut test.** For every detail, ask: "would the hiring manager for this posting care?" If not, cut it. It stays in the CV for the interview. A bullet that names one feature without saying why it matters is the failure this skill exists to fix.
- **Use the posting's keywords where they are true.** Put them inside real bullets and in the Skills section, not in a separate keyword list. Recruiters search applicant tracking systems by exact terms, so write the posting's form ("REST APIs", not only "web services"). Spell out an acronym once if the posting uses both forms.
- **Use numbers only if they are in the CV and Seanrei can defend them.** A small true number is better than none. No number is better than a made-up one.
- **Keep each item to two or three bullets, each one or two lines.** Don't let one or two words wrap onto their own line. Rephrase to pull them back.

### 6. Build and check

From the resume's folder:

```bash
latexmk -pdf -quiet <Name>.tex && latexmk -c
pdfinfo <Name>.pdf | grep Pages            # must be 1
pdftotext -layout <Name>.pdf - | less      # look for short wrapped lines
```

Then, from the repo root:

```bash
scripts/build_private.sh <path/to/Name.tex>                  # private copy, also one page
num=$(sed -n 's/.*\\def\\phone{\(.*\)}.*/\1/p' records/contact.tex | tr -cd '0-9'); t=${num: -9}
pdftotext <path/to/Name.pdf> - | tr -cd '0-9' | grep -c "$t"            # must be 0
pdftotext records/<Name>.pdf - | tr -cd '0-9' | grep -c "$t"            # 1, proves the check works
```

Render a preview (`pdftoppm -png -r 70`) into the scratchpad, look at it, and send the PDF to Seanrei.

### 7. Report

Keep the report short:
- **Style per item:** each item's style with a one-line reason tied to the posting. Example: "PC Flipper Toolkit: product-based, because the posting asks for people who ship user-facing features."
- **Keywords:** the posting's keywords now on the resume, and the ones left off because the CV doesn't support them.
- **Knockout questions:** how to answer them honestly.
- **What was cut**, so Seanrei can bring any of it back.
- **Next step:** ask whether to commit.

## Why these rules (research, December 2026)

- **Recruiters search more than software rejects.** Most applicant tracking systems store and search resumes. Recruiters find candidates by exact keyword, and automatic rejection comes mostly from screening questions (work authorization, location, licenses), not from the resume text. Hence exact posting terms in real bullets, and gaps handled honestly in the knockout answers. Sources: [ClearanceJobs](https://news.clearancejobs.com/2026/07/29/recruiters-reveal-ats-doesnt-kill-your-resume-its-overwhelming-volume/), [Enhancv](https://enhancv.com/blog/does-ats-reject-resumes/), [How ATS scoring works](https://atsverification.com/blog/how-ats-scoring-works/). The "75% rejected by bots" figure has no traceable source, so don't design around it.
- **Recruiters skim in about 7 seconds.** In TheLadders' eye-tracking study (a small sample run by a commercial job site), recruiters looked at name, titles, companies, dates and education, then scanned for keywords. Simple layouts did best. Hence lead with the point, and keep the template plain. Sources: [TheLadders study](https://www.bu.edu/com/files/2018/10/TheLadders-EyeTracking-StudyC2.pdf), [HR Dive](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-74-seconds/541582/).
- **Accomplishment, measure, method.** Laszlo Bock's XYZ formula ("accomplished X, as measured by Y, by doing Z") is a checklist, not a template, and many strong bullets use only two parts. For new graduates, a small believable number beats an inflated one. Sources: [Yale OCS](https://ocs.yale.edu/resources/writing-impactful-resume-bullets/), [Quartz](https://qz.com/273818/how-to-write-a-resume-that-gets-you-hired-at-google).
- **Finished, deployed projects with a clear story stand out.** Deployed projects and real users beat feature lists and tutorial clones, and interviewers ask why each choice was made. Hence product-style bullets for shipped work, and details saved for the interview. Sources: [CodePath](https://codepath.org/news/how-to-have-side-projects-that-stand-out-and-why), [Dice](https://www.dice.com/career-advice/using-personal-projects-to-land-your-first-job-in-tech).
- **AI screeners are inconsistent.** Studies find that AI resume screeners rank inconsistently and favor writing that sounds like their own. That is no reason to write in generic AI style, because a human reads the shortlist. Write specific, plain sentences that would hold up either way. Sources: [Castleman et al. 2026](https://arxiv.org/abs/2602.18550), [Xu et al.](https://arxiv.org/html/2509.00462v3).
