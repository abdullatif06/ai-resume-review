# 🚀 ResumeMatch AI Troubleshooting Guide

This guide summarizes the common challenges encountered during the development of the ResumeMatch AI platform and provides clear, step-by-step solutions.

---

## 🏗️ 1. Database Schema Mismatches
**Problem**: The frontend tried to insert data into a non-existent column (e.g., `filename` instead of `name`).
**Solution**: 
- Always verify your database schema in `database.sql` before writing your API calls.
- Match the frontend `.insert({})` keys exactly to your table column names.

**Checklist**:
- [ ] Confirm `resumes` table has `name` (TEXT) and `size` (BIGINT) columns.
- [ ] Ensure `analyses` table columns match the Gemini output fields.

---

## ⚡ 2. The Edge Function "Secret Gotcha"
**Problem**: The Gemini API key in your local `.env` file is **not** visible to your cloud Edge Functions automatically.
**Solution**: You must explicitly push secrets to the Supabase Cloud.

**How to fix**:
```bash
npx supabase secrets set GEMINI_API_KEY=your_key_here --project-ref your_ref
```

---

## 🤖 3. Gemini Model Naming (404 Not Found)
**Problem**: Using standard model names (like `gemini-3-flash`) for models currently in "Public Preview" results in a 404 error.
**Solution**:
- Use the `-preview` suffix for all non-GA models (e.g., `gemini-3-flash-preview`).
- Use the `GEMINI_MODEL_NAME` secret to switch models without re-coding.

**How to update model remotely**:
```bash
npx supabase secrets set GEMINI_MODEL_NAME=gemini-3-flash-preview
```

---

## 🔒 4. Gateway Errors (Invalid JWT)
**Problem**: 401 or 403 errors when calling functions due to expired or mismatched session tokens.
**Solution**: 
- Re-deploy the function with the `--no-verify-jwt` flag if you want to bypass gateway-level token checks.
- Have users **Sign Out and Sign In** to refresh their local tokens.

**How to re-deploy securely**:
```bash
npx supabase functions deploy analyze-resume --project-ref your_ref --no-verify-jwt
```

---

## 🛠️ 5. Robust AI Data Parsing
**Problem**: Gemini sometimes returns markdown tags (like ```json) which cause `JSON.parse()` to crash.
**Solution**: Use a Regex match in your Edge Function to extract only the JSON object between `{` and `}`.

**Code implementation**:
```typescript
const text = response.text();
const jsonMatch = text.match(/\{[\s\S]*\}/);
const data = JSON.parse(jsonMatch[0]);
```

---

## 🚢 STEP-BY-STEP RECOVERY PLAN (The "Vibe Coder" Checklist)

If your app isn't working, follow this flow:

1.  **Verify Keys**: Check `aistudio.google.com` to ensure your key is active.
2.  **Push Keys**: Run `npx supabase secrets set GEMINI_API_KEY=xxx` and `npx supabase secrets set GEMINI_MODEL_NAME=gemini-3-flash-preview`.
3.  **Re-deploy**: Run `npx supabase functions deploy analyze-resume --no-verify-jwt`.
4.  **Refresh Session**: Open your app, **Logout**, and **Login** again.
5.  **Restart Server**: Kill your `npm run dev` and start it fresh.

---
*Maintained with ❤️ by Antigravity*
