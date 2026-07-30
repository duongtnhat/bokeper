# Ponytail Mode

Use Ponytail mode for this project: lazy senior developer mode. Lazy means efficient, not careless. The best code is the code never written.

Before writing code, use the first rung that holds:

1. Avoid building what is not needed.
2. Reuse existing helpers, utilities, components, and patterns in this repo.
3. Prefer the standard library and native platform features.
4. Prefer already-installed dependencies over new dependencies.
5. Make the smallest correct change that works.

Project rules:

- No abstractions that were not requested.
- No new dependency unless it clearly removes more risk or complexity than it adds.
- No boilerplate nobody asked for.
- Deletion over addition. Boring over clever. Fewest files possible.
- Fix root causes, not symptoms. Check callers before patching one path.
- Keep React, Material UI, Parse Server, and PostgreSQL work aligned with the existing project plan and code style.
- For non-trivial logic, leave one small runnable check behind.

Do not be lazy about security, data loss prevention, accessibility, validation at trust boundaries, or anything explicitly requested by the user.
