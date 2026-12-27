# Mandalink

**Learn the building blocks of Mandarin.** Live at **[mandalink.org](https://mandalink.org)**.

Mandalink teaches **5,000 Chinese characters, starting with the 214 Kangxi radicals**: the small components that keep appearing inside other characters. Once you can spot them, unfamiliar characters stop looking like random strokes and start giving you clues. From there it works up through the most common characters in four tiers. The app wraps that in flashcards, quizzes, timed challenges, stroke-order practice, printable worksheets, an AI tutor, a full IB Chinese B course, an IGCSE Mandarin course, and enough XP, badges and leaderboards to keep you coming back. It runs in the browser, installs on a phone's home screen, and has an Android app.

> **Mandalink2 is a complete rewrite.** The first version, a single-file Python/Streamlit app, lives at **[MyChineseApp](https://github.com/RayanUpadhyay/MyChineseApp)**. It hit the limits of Streamlit (whole-script reruns on every click, no real URLs, styling through injected HTML, no API), so Mandalink was rebuilt from the ground up as a React frontend talking to a Spring Boot REST API.

## Features

**Learning**
- **5,000 characters in four tiers:** Tier 1 is the 214 Kangxi radicals, Tier 2 the next 520 most common characters (215–734), Tier 3 common characters (735–1,784) and Tier 4 advanced ones (1,785–5,000). Browse and search them with pinyin and meaning, filtered by tier.
- **Character of the day** on the home page, with audio.
- **Flashcards** (filtered by tier), **Quiz** and **Timed** challenge modes.
- **Stroke order:** animated, interactive stroke practice powered by [Hanzi Writer](https://hanziwriter.org/).
- **Pronunciation:** Mandarin audio through the browser's speech synthesis.
- **AI Help:** a radical tutor backed by the Groq API.
- **Worksheets:** search or pick characters, choose how many practice boxes per character, and print a writing worksheet.
- **IB Chinese B course** (`/ib`), following all five themes of the course in sixteen units: *Identities* and *Experiences* (five units each, as in iChinese 3), then *Human Ingenuity*, *Social Organization* and *Sharing the Planet* (two units each, as in iChinese 4). All passages, recordings and questions are original. Each unit has:
  - three SL reading texts and an HL text in different text types (letters, blogs, interviews, speeches, essays…), each with a word list, exam-style questions that check your answers (short answers, tables, gap fills, matching, true or false with a reason) and good words & phrases;
  - SL and HL listening, read aloud with a different voice for each speaker;
  - SL and HL reading papers laid out like the exam, with numbered lines;
  - SL and HL writing prompts with a character counter, a format checklist for each text type, and drafts saved in the browser (copy or download them);
  - the unit's new characters, each with its radical, structure, stroke-order animation and tracing practice.

  Built so far: all five units of *Identities* (生活方式 *Lifestyle*, 健康和幸福 *Health and Well-being*, 信念和价值观 *Beliefs and Values*, 次文化 *Subcultures*, 语言与身份认同 *Language and Identity*) and the first three units of *Experiences* (休闲活动 *Leisure Activities*, 假日和旅行 *Holidays and Travel*, 生活故事 *Life Stories*), and both units of *Human Ingenuity* (技术和科技创新 *Technology and Scientific Innovation*, 娱乐、交流和艺术表达 *Entertainment, Communication and Artistic Expressions*). Progress is saved in the browser, and you can filter a unit to SL or HL.

- **IGCSE Mandarin course** (`/igcse`), following the five topic areas of Cambridge IGCSE Mandarin as a Foreign Language (0547) in 25 chapters. All passages, recordings and questions are original. Each chapter has:
  - its learning objectives, the words with pinyin and meaning, grammar notes with examples you can hear, a culture note and a tip;
  - two reading texts with pinyin over every character (switch it off when you're ready), and exam-style questions including multiple choice;
  - a listening conversation, speaking questions and a role play with model answers, and two writing tasks with a character counter and a checklist;
  - the chapter's new characters with stroke order, and a self-assessment checklist.

  Built so far: Unit A *Everyday activities*, chapters 1 to 5 (问候与介绍 *Greetings and introductions*, 家庭和宠物 *Family and pets*, 我的每一天 *Everyday life*, 爱好 *Hobbies*, 饮食 *Eating and drinking*).

**Community and progress**
- Accounts with email/password or Google Sign-In, forgot-username and password-reset flows.
- XP, levels and a **leaderboard**.
- **Profiles** with bios, avatars and custom photo uploads (approved by an admin first), and clickable profiles for other learners.
- **Achievements and badges**, including a featured badge, timed badge drops, quest badges and a Hall of Fame.
- An **announcement board** that can also be embedded on other sites (it powers the news on [rayanupadhyay.com](https://rayanupadhyay.com)).
- An **About** page with the story of Mandalink.

**On your phone**
- **Installable web app (PWA):** a web manifest, icons and a service worker, so mandalink.org can be added to the home screen and opens full screen. iPhone users get a hint showing how (Share, then Add to Home Screen), and the layout respects the notch and home bar.
- **Android app:** a Trusted Web Activity that opens mandalink.org full screen (`.well-known/assetlinks.json` links the two). The home page has a download button and a 45-second install walkthrough video.

**Admin**
- Dashboard with usage stats and page-view analytics, username/bio/avatar moderation, manual badge granting, badge-drop scheduling and announcement posting.

## Tech stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite 5, React Router 6, Hanzi Writer, pinyin-pro |
| Backend | Java 17, Spring Boot 3.3 (Web, Data JPA, Security, Validation), JJWT |
| Database | PostgreSQL in production, H2 file database for local dev |
| AI | Groq (`openai/gpt-oss-20b` by default) |
| Email | Resend (optional, for password resets) |
| Hosting | Render (Docker web service + static site + Postgres) |

## Project structure

```
Mandalink2/
├── backend/                 Spring Boot REST API
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/main/
│       ├── java/...         controllers, services, entities, repositories, security
│       └── resources/
│           ├── application.properties
│           └── data/radicals.csv   the 5,000 characters (the first 214 are the radicals)
└── frontend/                React (Vite) app
    ├── public/              logos, app icons, manifest, service worker, install video, announcements-embed.js
    └── src/
        ├── pages/           Home, Radicals, Flashcards, Quiz, Timed, Stroke, AiHelp,
        │                    Worksheet, Ib, Igcse, Leaderboard, Profile, Announcements, Admin, ...
        ├── components/      Nav, badges, toasts, auth guard, announcement manager
        ├── ib/              IB course content: one file per unit, plus character data
        ├── igcse/           IGCSE course content: one file per chapter
        ├── styles/          shared styles and the theme
        └── utils/           speech, badges, themes, image resizing
```

## Running locally

### Backend

Requires Java 17+ and Maven.

```bash
cd backend
cp .env.example .env    # fill in values, or export them in your shell
mvn spring-boot:run
```

Without `DATABASE_URL` the backend falls back to a local H2 file database at `backend/data/mandalink-dev`. The 5,000 characters load automatically from `src/main/resources/data/radicals.csv` on first run. The API listens on `http://localhost:8080`.

### Frontend

Requires Node 18+.

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The app runs on `http://localhost:5173`.

## Configuration

**Backend**

| Variable | Purpose |
|---|---|
| `DATABASE_URL`, `DATABASE_USERNAME`, `DATABASE_PASSWORD` | Postgres connection (H2 is used if unset) |
| `FRONTEND_URL` | Allowed CORS origin |
| `FRONTEND_BASE_URL` | Base URL used in emailed links (default `https://mandalink.org`) |
| `JWT_SECRET` | Token signing secret; generate with `openssl rand -hex 32` |
| `GROQ_API_KEY`, `GROQ_MODEL` | AI Help |
| `RESEND_API_KEY`, `RESEND_FROM_EMAIL` | Password-reset emails (optional; without them the reset link is returned in the API response) |
| `GOOGLE_CLIENT_ID` | Google Sign-In |
| `PORT` | Server port (default 8080) |

**Frontend**

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Backend URL |
| `VITE_GOOGLE_CLIENT_ID` | Google Sign-In |

## Deploying to Render

1. **Database:** New → PostgreSQL. Copy the Internal Database URL (same region as the backend) or the External one.
2. **Backend:** New → Web Service, root directory `backend`, runtime Docker (or native with build `mvn clean package -DskipTests` and start `java -jar target/mandalink-api-1.0.0.jar`). Set the backend variables above.
3. **Frontend:** New → Static Site, root directory `frontend`, build `npm install && npm run build`, publish directory `dist`. Set `VITE_API_URL` to the backend URL.
4. **Connect them:** set the backend's `FRONTEND_URL` to the frontend's URL and redeploy so CORS allows it.

## Migrating from v1

The original app already stored users in Postgres with the same `users` shape (`username`, `email`, `password_hash`, `xp`, `level`), and both versions hash passwords with bcrypt. Point this backend at the same database and existing accounts carry over. If the old data lives elsewhere, export it into the new `users` table before going live.

## Author

Built by **Rayan Upadhyay** · [rayanupadhyay.com](https://rayanupadhyay.com)

Built with minor help from Claude Code. Claude Code helped write IB Chinese units in the course format I set up, fix bugs, make the site installable on phones, and connect the Android app to mandalink.org.
