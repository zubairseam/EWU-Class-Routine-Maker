<div align="center">

# 🎓 EWU Class Routine Maker

### Turn your EWU advising slip into a clean, editable weekly class routine.

A lightweight web application designed to help East West University students organize their semester timetable. Upload your advising slip, review your course details, make adjustments, and create a routine that's easy to view and share.

[**🚀 Open Live App**](https://ewu-class-routine-maker.zubairseam.workers.dev)

</div>

---

## ✨ What it does

EWU Class Routine Maker helps students turn course-registration information into a practical weekly schedule.

- **Advising slip workflow** — upload your advising slip PDF to get started.
- **Editable course details** — review and adjust course, section, time, and room information.
- **Weekly timetable** — see your classes organized in a visual weekly layout.
- **PDF export** — save or print your generated routine.
- **Browser-based** — access the app through a modern web browser without installing a desktop application.

> Always review extracted or entered course information against your official advising slip and university schedule before relying on the generated routine.

## 🖥️ Live application

**[ewu-class-routine-maker.zubairseam.workers.dev](https://ewu-class-routine-maker.zubairseam.workers.dev)**

## 🧰 Technology

- JavaScript
- Cloudflare Workers
- HTML served by a Worker
- Wrangler for local development and deployment

## 📁 Repository structure

```text
.
├── worker.js       # Cloudflare Worker and application delivery
├── wrangler.toml   # Wrangler deployment configuration
└── README.md       # Project documentation
```

## 🚀 Run and deploy

### Prerequisites

- Node.js and npm
- A Cloudflare account
- Wrangler CLI

### Setup

```bash
npm install -g wrangler
wrangler login
```

### Local development

```bash
wrangler dev
```

### Deploy

```bash
wrangler deploy
```

The Worker is configured through `wrangler.toml`.

## 🎯 Who is it for?

Primarily built for East West University students who want a simpler way to organize their class schedules after registration.

## 🔒 Privacy and responsible use

The application is provided as a timetable-organizing aid. Do not upload or share documents containing personal information on devices or services you do not trust. Verify all timetable details with official university sources.

## 🛠️ Future improvements

Potential directions for future development:

- Better handling of different advising-slip layouts
- Conflict detection for overlapping classes
- More timetable themes and print layouts
- Calendar export
- Improved mobile experience

## 👨‍💻 Author

**Zubair Seam**  
Electrical & Electronic Engineering Student

- GitHub: [@zubairseam](https://github.com/zubairseam)

## 📄 License

No license has been specified yet. Please contact the repository owner before reusing or redistributing this project.

---

<div align="center">

Made for a more organized semester. 💙

</div>


## Visitor counter

The live site includes a small visitor counter showing total page visits and estimated unique browser visitors. Statistics are stored in Cloudflare D1.

The Worker uses the `DB` binding configured in `wrangler.toml`. The production database is named `ewu-routine-stats`. A random browser identifier is stored in local storage to estimate unique visitors; clearing browser storage or using another browser/device may count as a new visitor.
