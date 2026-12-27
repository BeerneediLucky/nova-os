# NOVA OS

**An AI-powered desktop assistant designed to turn everyday instructions into completed tasks.**

NOVA OS is an experimental desktop AI assistant being developed with Electron, React, TypeScript and Sarvam AI. The goal is to create a desktop agent that can understand natural-language instructions, plan tasks and execute approved actions through controlled tools.

## Project Status

🚧 **Early development — Hackathon project**

The Electron application foundation and secure main-process/preload communication are being developed. Sarvam API integrations and task-execution capabilities are planned.

## Vision

Build a desktop assistant that helps users get everyday digital tasks done through natural-language and voice commands, with user approval and clear execution feedback.

## Planned Features

- Natural-language task understanding.
- AI-powered task planning.
- Voice input and spoken responses.
- Indian-language support.
- Controlled browser and desktop workflows.
- Permission prompts before sensitive actions.
- Execution history and task status reporting.

*These are planned capabilities, not claims that they are already implemented.*

## Technology Stack

| Technology | Purpose |
|---|---|
| Electron | Desktop application |
| React | User interface |
| TypeScript | Application logic and type safety |
| Sarvam AI | Planned language, speech and translation integrations |
| Node.js | Main-process runtime |

## Getting Started

### Prerequisites

- Node.js
- npm
- macOS, Windows or Linux

### Installation

```bash
git clone https://github.com/BeerneediLucky/nova-os.git
cd nova-os
npm install
```

### Run in development

```bash
npm run dev
```

### Type checking

```bash
npm run typecheck
```

## Security Principles

- Keep API keys out of source code and public repositories.
- Use environment variables for local secrets.
- Keep Electron context isolation enabled.
- Keep Node integration disabled in the renderer.
- Expose only specific, purpose-built APIs through preload.
- Require user approval for sensitive actions.

## Roadmap

- [x] Create Electron + React + TypeScript foundation.
- [ ] Verify secure renderer-to-main IPC communication.
- [ ] Integrate Sarvam language model.
- [ ] Implement task planning.
- [ ] Add speech input and output.
- [ ] Build controlled task-execution tools.
- [ ] Add Indian-language workflows.
- [ ] Prepare a working demonstration and release.

## Hackathon

Built for the **Sarvam AI Year-End Hackathon 2026**.

## Author

**Lucky Beerneedi**

GitHub: [@BeerneediLucky](https://github.com/BeerneediLucky)

---

NOVA OS is an experimental project. Features and integrations will be documented as they are implemented and tested.