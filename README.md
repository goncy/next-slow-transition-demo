# How to reproduce the issue

1. `next build`
2. Output shows `/p/1` and `/p/7` in the build output
3. `next start`
3. Go to `/` scroll down to link for `/p/7` and click it, it should be instant, it's not

---

4. Stop server, rebuild and restart
5. Go directly to `/p/7` without going through the home page. It's instant
6. `.next/server/app/p` shows the correct outputs generated at build time