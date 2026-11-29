# Hiwar (حوار)

*Hiwar means "dialogue" in Arabic.*

Hiwar helps you learn Arabic by doing, not just reading. Write letters and words, say them out loud, and have conversations with an AI partner. Every attempt gets a score and a specific tip on how to improve, and your history is saved to your own account.

> **Status:** early development. Features marked *(planned)* are not built yet.

## Features

- **Writing practice**: draw letters on a canvas and get a score based on shape, stroke order, stroke direction and dot position, with a replay of the correct strokes.
- **Pronunciation practice**: listen to a reference recording, record yourself, and get a score and expected-versus-heard feedback.
- **AI conversation** *(planned)*: practice speaking and writing Arabic with an AI partner that replies and corrects your mistakes.
- **Air writing** *(planned)*: draw letters in the air and let the camera track your fingertip.
- **Accounts, history and progress**: sign up, log in, and see accuracy per letter, streaks and score trends.
- **Review queue**: items you get wrong come back sooner (spaced repetition).
- **Installable PWA** *(planned)*: install it on your phone or desktop; writing practice works offline.

## Tech stack

| Layer | Technology |
| --- | --- |
| Front end | React, Vite, React Router |
| Writing input | HTML canvas with pointer events |
| Speech recognition | Browser Web Speech API (Arabic) |
| Recording | MediaRecorder API |
| Back end | Django and Django REST Framework |
| Auth | Django authentication (token or JWT) |
| Database | PostgreSQL (SQLite for local development) |
| File storage |Supabase Storage |
| AI conversation *(planned)* | An LLM API, called from the Django back end so the API key stays private |

## How it works

1. The React app captures a drawing or a recording.
2. Scoring for handwriting runs in the browser and produces a score plus feedback.
3. The app sends each attempt to the Django API, which saves it and updates the user's progress.
4. The progress page reads the saved attempts and shows accuracy per item and score trends.

Each user can only read and write their own attempts, recordings and progress.

## Data model

| Model | Purpose |
| --- | --- |
| User / Profile | Account and display name |
| Item | A letter, letter form or word to practice: Arabic text, transliteration, audio |
| Attempt | One practice try: user, item, kind (writing or speech), score, feedback, strokes or transcript, recording, timestamp |
| Progress | Per user and item: best score, times seen, next review date |

## Project structure

```
hiwar/
├── frontend/        # React app (Vite)
├── backend/         # Django project and apps
└── README.md
```

## Getting started

### Requirements

- Node.js 18 or newer
- Python 3.10 or newer
- PostgreSQL (optional for local development; SQLite works)

### Back end

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env             # then fill in your values
python manage.py migrate
python manage.py runserver
```

### Front end

```bash
cd frontend
npm install
cp .env.example .env             # set the API URL, e.g. http://localhost:8000
npm run dev
```

The front end runs at `http://localhost:5173` and the API at `http://localhost:8000` by default.

### Environment variables

Back end (`backend/.env`):

| Variable | Description |
| --- | --- |
| `SECRET_KEY` | Django secret key |
| `DEBUG` | `True` for local development |
| `DATABASE_URL` | Database connection string |
| `ALLOWED_HOSTS` | Allowed host names |
| `CORS_ALLOWED_ORIGINS` | Front end origin(s) allowed to call the API |
| `LLM_API_KEY` | Key for the AI conversation feature *(planned)* |

Front end (`frontend/.env`):

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Base URL of the Django API |

## Browser support

Speech recognition works best in Chrome and Edge and is limited in Firefox and Safari. The app shows a message when it is unavailable.

## Privacy

Voice recordings are personal data. Recordings are private to the user who made them, and users should be able to delete their recordings and account data.

## Roadmap

1. Project setup and letter list with reference audio
2. Writing practice and scoring
3. Pronunciation practice and scoring
4. Accounts and saved history
5. Progress page and review queue
6. Words, mobile layout and deployment
7. PWA support
8. AI conversation partner
9. Air writing with the camera

## Contributing

Issues and pull requests are welcome once the project is set up for contributions.

## License

To be decided.
