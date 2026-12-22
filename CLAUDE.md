# Portfolio

This repo holds two things: Seanrei Valdeabella's portfolio documents, and the portfolio website that shows them.

## Layout
- `curriculum_vitae/src/SeanreiEthan_Valdeabella_CV.tex`: the CV source (Jake Gutierrez resume template, MIT). The built `SeanreiEthan_Valdeabella_CV.pdf` sits next to it and is committed.
- `resumes/<focus>/`: one-page resumes picked from the CV for a kind of job, each a `.tex` with its built PDF committed beside it. `resumes/ai_engineering/SeanreiEthan_Valdeabella_AIEngineer_Resume.tex` is for AI engineering roles (added 2026-12-08); `resumes/python_developer/SeanreiEthan_Valdeabella_PythonDeveloper_Resume.tex` is for Python developer roles (added 2026-12-13); `resumes/software_engineer/SeanreiEthan_Valdeabella_SoftwareEngineer_Resume.tex` is for software engineer and software developer roles (added 2026-12-13); `resumes/dotnet_developer/SeanreiEthan_Valdeabella_DotNetDeveloper_Resume.tex` is for .NET developer roles, with two C# projects (added 2026-12-19). The C# projects target .NET Framework 4.7.2, so never claim .NET Core. `resumes/product_engineer/SeanreiEthan_Valdeabella_ProductEngineer_Resume.tex` is for product engineer roles (full-stack, AI-assisted, leadership), first made for Whitecloak's 2027 Launchpad Program (added 2026-12-22).
- `cover_letters/<company_role>/`: one-page cover letters, one folder per application, each `SeanreiEthan_Valdeabella_CoverLetter.tex` with its built PDF beside it (added 2026-12-13). Same header as the resumes, and every claim drawn from the CV. First: `cover_letters/jpmorganchase_fresh_graduates/`.
- `completions/Course Certificates/`, `completions/Specialization Certificates/`: course and specialization certificates (Meta, Google, IBM, Cisco).
- `certifications/<Name>/`: industry certifications (ITS Software Development). Score reports hold personal details, so they are gitignored and never published (decided 2026-11-22).
- `accomplishments/`: awards, OJT, research congress, TOPCIT and similar.
- `website/`: the website. React + Vite (see "Website" below).
- `records/`: local only and gitignored, never pushed (added 2026-12-08). `records/contact.tex` holds Seanrei's phone number as one line, `\def\phone{...}`. Private details go here, not in the repo.

## Conventions
- The CV is the master record of Seanrei's skills, experience and accomplishments (decided 2026-11-28). The website and any future one-page resumes are drawn from it, so a change goes into the CV's `.tex` first, then the site. A resume is a short pick from the CV, never a separate source.
- CV and resume files are named `SeanreiEthan_Valdeabella_CV` and `SeanreiEthan_Valdeabella_<Role>_Resume`, with the role in PascalCase (e.g. `PythonDeveloper`), for both the `.tex` and the PDF (decided 2026-12-13). The PDF is what employers download, so the name is for them.
- Certificate files are named `YYYY-MM-DD. Issuer Title.pdf`, where the date is the completion date. The website should parse its listings from these names, not from a hand-kept copy.
- Folder names are `snake_case`. File names are left human-readable.
- Agent-written markdown (intents, specs, plans, ADRs) goes in `specs/`, never `docs/`. When a skill says `docs/...`, use `specs/...` instead (e.g. `docs/intent/x.md` becomes `specs/intent/x.md`). This also applies to `tasks/`: the plan is `specs/plan.md` and the task list is `specs/todo.md`.
- Commit messages, pull request descriptions and GitHub comments never link to a Claude session: no `Claude-Session:` lines and no `claude.ai/code/session` URLs, in this repo or any of Seanrei's others (decided 2026-12-08).
- PDFs are the source of truth. Don't rename or move them without asking, because the website and outside links may point at them.

## Commands
- Build the CV: `cd curriculum_vitae/src && latexmk -pdf SeanreiEthan_Valdeabella_CV.tex` (pdflatex, TeX Live).
- Build a resume the same way from its folder, e.g. `cd resumes/ai_engineering && latexmk -pdf SeanreiEthan_Valdeabella_AIEngineer_Resume.tex`. Keep each resume to one page. Cover letters build the same way from their folder, and `scripts/build_private.sh` works on them too.
- Build a copy with the phone number in the header: `scripts/build_private.sh resumes/ai_engineering/SeanreiEthan_Valdeabella_AIEngineer_Resume.tex` (or the CV's `.tex`). It reads `records/contact.tex` and writes `records/<Name>.pdf`, same clean name, gitignored with the rest of `records/`. The normal build never shows the number, so the committed PDFs stay without it.
- Clean the CV build files: `latexmk -c`. Build output other than the PDF is gitignored.

## Website
- Stack: React + Vite (decided 2026-11-21).
- Design: Figma file `zS6WnE2UAjd8LnLRyVCu8D`. Read [specs/figma-workflow.md](specs/figma-workflow.md) before coding any visual design. The direction is Family album (chosen 2026-11-22). It is built in Foundations, Components and Designs, light and dark, all tagged `[Ready for dev]` (2026-11-22). `specs/intent/visual-design.md` and `specs/ideas/project-cards.md` are dropped, so don't build from them. Only build from sections tagged `[Ready for dev]`. No emojis in Figma names or copy.
- Hosting: GitHub Pages via GitHub Actions, at `https://shibarashii.me/` (custom domain bought at Namecheap 2026-11-29; see `specs/SPEC.md`).
- Browser support (decided 2026-11-22): newer browser features are fine if the page still works without them. No polyfills. Where popover is missing, the mobile menu falls back to plain links.
- Code map (`website/src/`): `content.ts` holds all section data as `Group<T>[]` and imports the PDFs from outside the Vite root with `?url` (a missing PDF fails the build) or `?preview=<width>` (a rendered image). `completions.ts` is the pure filename parser, tested by `completions.test.ts`; `sections/Credentials.tsx` feeds it via `import.meta.glob` over `completions/`. One component per section in `sections/`, tech logos in `logos/` (exported from `logos/index.ts`), project images in `screenshots/` and `figures/`. A content change usually touches only `content.ts`.
- Commands, all from `website/`: `npm ci` (install), `npm run dev` (http://localhost:5173/), `npm run build`, `npm run preview` (http://localhost:4173/), `npm run lint`, `npm test`. Run `npm test && npm run build` before committing website changes. `dev` and `build` need `pdftoppm` (poppler) for the certificate previews.

## Starting a Figma design session
Do this before changing anything in the Figma file, so new work matches what is there.
1. Read [specs/figma-workflow.md](specs/figma-workflow.md), the file's README page, and the "Visual design" and "Skills shown" parts of `specs/SPEC.md`.
2. Load the `figma-use` skill, plus `figma-generate-library` for components or `figma-generate-design` for pages. Call `create_session` once and pass its ID on every call.
3. Read the current state first (section tags, component names, the frames you will touch). Seanrei may have edited the file by hand, so never rebuild from memory or from an old session's notes.
4. Reuse before making anything: `color/*`, `space/*`, `radius/*` and `layout/*` variables, the text and effect styles, and the components. No raw hex, no one-off text sizes, no detached instances. Brand logos keep their own colors.
5. New ideas go in Explorations and wait for Seanrei's pick. Approved work goes Foundations, then Components, then Designs.
6. Page layout changes are made in four frames: desktop and mobile, each in light and dark. Component changes reach all four on their own.
7. Finish with the checks in figma-workflow.md. Retag a section `[Ready for dev]` only on Seanrei's OK.
8. Update `specs/SPEC.md`, `specs/todo.md` and this file if a decision changed.

## Boundaries
- The CV holds personal contact details. Never send its contents, or the PDFs, to outside services unless asked.
- Never commit, push or publish anything from `records/` or any `*-private.pdf`. A CV or resume PDF outside `records/` must never hold the phone number.
- Never commit secrets or `.env` files.
- Ask before adding a dependency to the website.
