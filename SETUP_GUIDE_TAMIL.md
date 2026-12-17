# JobSphere – Setup & Deploy Guide (Tamil / Tanglish)

## 0. Version 2 – puthu features-a eppadi test panrathu

Backend first time start aagumbothu **2 demo accounts** automatic-a create aagum:

| Account | Email | Password |
|---|---|---|
| Job Seeker | `seeker@jobsphere.dev` | `password123` |
| Employer | `employer@jobsphere.dev` | `password123` |

Login page-la **"Demo job seeker"** / **"Demo employer"** button click pannina podhum.

**Job Seeker-a test panna:**
1. **Profile** → resume PDF upload pannunga → skills automatic-a varum → **Save**.
2. **Browse Jobs** → `react jobs in hyderabad`, `python above 7 lpa`, `fresher` maathiri type panni paarunga. "Understood:" chips varum.
3. Ethavathu job open pannunga → **match score %**, **skill gap + Learn links**, **Interview prep** questions paarunga.
4. **Apply now** → **My Applications**-la status track pannunga.
5. ❤️ Save, **Map** view, **Fresher Zone**, **Salary Insights**, 🌙 dark mode, **தமிழ்** button ellam try pannunga.

**Employer-a test panna:**
1. **Dashboard** → views, applications, pipeline charts.
2. **Applicants** → card-a drag panni Shortlisted / Interview column-ku move pannunga.
3. **Post a Job** → puthu job create / edit / delete.

**Email notifications (optional):** Gmail-la 2-Step Verification on panni **App password** create pannunga. Apram backend start panra munnaadi:
```powershell
$env:SPRING_MAIL_HOST="smtp.gmail.com"
$env:SPRING_MAIL_PORT="587"
$env:SPRING_MAIL_USERNAME="unga@gmail.com"
$env:SPRING_MAIL_PASSWORD="16-letter-app-password"
```
Set pannala na emails anuppaathu, backend log-la mattum `[email not sent - SMTP not configured]` nu varum. Mattha ellaam normal-a work aagum.

**Palaya data:** munnaadi MongoDB-la irundha 20 jobs automatic-a demo employer-kku assign aagidum, delete aagaathu.

---

## 1. Laptop-la install panna vendiyathu

| Software | Link | Check command |
|---|---|---|
| Java JDK 17 (Temurin) | https://adoptium.net | `java -version` |
| Node.js 20 LTS | https://nodejs.org | `node -v` |
| Git | https://git-scm.com | `git --version` |
| VS Code | https://code.visualstudio.com | – |
| MongoDB | Atlas (cloud, free): https://www.mongodb.com/atlas **or** MongoDB Community Server (local) | – |

Maven thani-ya install panna thevai illa. `mvnw` / `mvnw.cmd` thaana download pannikkum.

---

## 2. MongoDB Atlas (free database)

1. mongodb.com/atlas-la sign up pannunga → **Create cluster → M0 Free**.
2. **Database Access** → New user create pannunga (username + password nyabagam vechukkonga).
3. **Network Access** → Add IP → `0.0.0.0/0` (Allow from anywhere).
4. **Connect → Drivers** → connection string copy pannunga:
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/jobsphere`
   (`<password>` idathula unga password podunga.)

Local MongoDB install pannirundha intha step skip pannalaam.

---

## 3. Laptop-la run panrathu

### Backend (Terminal 1)

Windows PowerShell:
```powershell
cd JobSphere\Backend
$env:MONGODB_URI="mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/jobsphere"
.\mvnw.cmd spring-boot:run
```

Mac / Linux:
```bash
cd JobSphere/Backend
export MONGODB_URI="mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/jobsphere"
chmod +x mvnw
./mvnw spring-boot:run
```

`Started JoblistingApplication` nu vantha ready.
- Check: http://localhost:8080 → `{"status":"ok"...}`
- Swagger: http://localhost:8080/swagger-ui/index.html
- First time run-la 20 sample jobs automatic-a DB-la add aagum.

### Frontend (Terminal 2)

```bash
cd JobSphere/Frontend
npm install
npm run dev
```

Browser-la http://localhost:5173 open pannunga.

**Backend illama frontend mattum paakanum na:** `Frontend/.env`-la `VITE_DEMO_MODE=true` pottu `npm run dev` pannunga.

---

## 4. Online deploy (free)

### Step A – GitHub-ku push pannunga
```bash
cd JobSphere
git init
git add .
git commit -m "JobSphere full project"
git branch -M main
git remote add origin https://github.com/UNGA_USERNAME/JobSphere.git
git push -u origin main
```

### Step B – Backend → Render.com
1. render.com-la GitHub vechu login pannunga.
2. **New → Blueprint** → unga JobSphere repo select pannunga (`render.yaml` use aagum).
3. Environment variables:
   - `MONGODB_URI` = Atlas connection string
   - `CORS_ALLOWED_ORIGINS` = ippothaikku `https://*.vercel.app`
   - `FRONTEND_URL` = unga Vercel URL (email links-ku)
   - `JWT_SECRET` Render thaane random-a create pannum (render.yaml-la set pannirukku)
4. Deploy. 5-8 nimisham aagum. URL kidaikkum, e.g. `https://jobsphere-api.onrender.com`.
5. Antha URL browser-la open panni `{"status":"ok"}` varutha nu check pannunga.

### Step C – Frontend → Vercel
1. vercel.com → GitHub login → **Add New → Project** → repo import.
2. **Root Directory = `Frontend`** (romba mukkiyam!). Framework = Vite.
3. Environment Variables:
   - `VITE_API_URL` = Render URL (kadaisila `/` podaatheenga)
   - `VITE_DEMO_MODE` = `false`
4. Deploy → `https://jobsphere-xxxx.vercel.app` kidaikkum.

### Step D – CORS fix
Render → service → Environment → `CORS_ALLOWED_ORIGINS` = unga exact Vercel URL → Save (auto redeploy aagum).

---

## 5. Common problems

| Problem | Solution |
|---|---|
| Frontend-la "Cannot reach the backend" | Render free server sleep-la irukkum, 1 nimisham wait panni Retry. Illana `VITE_API_URL` correct-a nu paarunga. |
| Browser console-la CORS error | Render-la `CORS_ALLOWED_ORIGINS`-la Vercel URL correct-a irukka nu check (`https://` venum, kadaisila `/` vendaam). |
| Backend start aagala, MongoDB timeout | Atlas Network Access-la `0.0.0.0/0` add pannala, illa password thappu. |
| `mvnw: Permission denied` (Mac/Linux) | `chmod +x mvnw` |
| `JAVA_HOME not set` | JDK 17 install panni terminal restart pannunga. |
| Vercel-la page refresh pannuna 404 | `vercel.json` already fix pannirukku. Root Directory `Frontend` nu set pannirukkanum. |
| VITE env maathunathu effect aagala | Vercel-la env maathuna piragu **Redeploy** pannanum. |
