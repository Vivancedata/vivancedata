---
name: verify
description: Boots the VivanceData Next.js dev server and checks that the home page renders and the email health route answers.
---

# Verify the running site

Needs no secrets. Without `RESEND_API_KEY` the pages render and the email routes answer 503.

1. Install: `npm ci`
2. Start, probe and stop in one shell (pick a free port):

   ```bash
   (npm run dev -- -p 3111 >/dev/null 2>&1 &)
   for i in $(seq 120); do curl -fsS -o /dev/null localhost:3111 2>/dev/null && break; sleep 1; done
   curl -sS localhost:3111 | grep -o '<title>[^<]*</title>'
   curl -sS -w '\n%{http_code}\n' localhost:3111/api/health/email
   kill $(lsof -ti tcp:3111)
   ```

3. Expect:
   - `<title>VivanceData - AI for construction, HVAC, logistics and manufacturing</title>`
   - `{"deliverable":false,"status":"unconfigured"}` and `503` with no email provider set;
     `{"deliverable":true,"status":"ready"}` and `200` with one.

4. If `/` answers 500 and the log says `../ui/src/... is outside configured roots`, there is a
   checkout of the `ui` repo next to this one: `tailwind.config.ts` scans `../ui/src` and Turbopack
   refuses files outside its root. Start with `npx next dev --webpack -p 3111` instead of
   `npm run dev`; the rest is the same.

5. `next dev` writes an untracked `AGENTS.md` at the repo root. Delete it before committing.

For a UI change, also load the page you touched. The gate before a PR is `npm run verify` and
`npm run verify:e2e`, not this skill.
