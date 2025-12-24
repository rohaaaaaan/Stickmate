# StickMate — Product Requirements Document (PRD)

## 1. Product Overview

**StickMate** is a calm, ambient desktop companion that lives on top of all applications, providing presence, gentle nudges, and embodied system actions without interrupting user focus.

It is **not** a chatbot and **not** a productivity manager.  
It is a **quiet digital coworker**.

---

## 2. Vision

Create a desktop companion users emotionally adopt — something they miss when it’s gone.

> Silence over chatter  
> Presence over intelligence  
> Determinism over unpredictability  

---

## 3. Problem Statement

Knowledge workers and students working long hours alone experience:
- Focus fatigue
- Isolation
- Missed breaks (water, posture, rest)
- Cognitive overload from tools that interrupt

Existing solutions are intrusive, noisy, judgmental, or demand attention.

---

## 4. Target Users (ICP)

### Primary Users
- Developers
- Designers
- Writers
- Students
- Remote / WFH workers
- ADHD-prone users

### Explicitly Out of Scope (v1)
- Corporate teams
- Managers
- Non-desktop users
- Mobile-first users

---

## 5. Core Value Proposition

> “A small presence on your screen that helps you stay in flow — without demanding attention.”

---

## 6. Product Principles (Non-Negotiable)

1. Silence > Speech  
2. Presence > Intelligence  
3. Deterministic > Smart  
4. Never interrupt typing  
5. User should forget it exists — until it’s gone  

If a feature violates these principles, it must be rejected.

---

## 7. Core Features (MVP v0.1)

### 7.1 Desktop Overlay
- Always-on-top transparent window
- Frameless and draggable
- Click-through when idle
- Works across all applications

---

### 7.2 Stickman Character
- Minimal black-and-white stickman
- Low-frame animations
- Lightweight rendering
- Fixed size (scaling later)

---

### 7.3 Behavior System (FSM-Based)

StickMate behavior is driven by a deterministic Finite State Machine.

#### States

| State     | Trigger                     | Behavior                     |
|-----------|-----------------------------|------------------------------|
| Idle      | Light activity               | Breathing, blinking          |
| Focused   | Continuous typing            | Still, calm posture          |
| Reminder  | Time-based                  | Small gesture + one line     |
| Playful   | User interaction             | Short reaction animation     |
| Sleep     | Long inactivity              | Curls up / fades             |
| Annoyed   | Ignored nudges (rare)        | Mild body language           |

Rules:
- No randomness
- No AI-driven transitions
- Fully deterministic

---

### 7.4 Reminders (Gentle Only)

Supported reminders:
- Drink water
- Take a break
- Stretch
- Night sleep reminder

Constraints:
- Max 1 reminder every 30–60 minutes
- Never during active typing
- No sounds by default
- No notifications outside the character

---

### 7.5 Embodied Commands (Key Feature)

User command → physical animation → system action executes in parallel.

#### Supported Commands (MVP)
- **Open App**
  - Stickman kicks → app opens instantly
- **Note This**
  - Stickman pulls sticky note → scribbles → pins note
- **Start Focus**
  - Stickman sits calmly
- **Take Break**
  - Stickman stretches / gestures away

**Important:**  
Animations must never block system execution.

---

### 7.6 Sticky Notes
- Visual sticky notes pinned near screen edge
- Persist across sessions
- Click to open notes panel
- Plain text only (v1)

---

## 8. Intelligence Architecture

### 8.1 Primary Brain (Mandatory)
- Rule-based FSM
- Timers
- Mouse and keyboard activity detection
- Active window detection

### 8.2 Optional LLM (v1.5+)

LLM usage is optional and sandboxed.

Allowed:
- Generate new one-line phrases
- Rename focus sessions
- Rephrase sticky notes

Hard limits:
- Max 1 LLM-generated line per hour
- No decision-making authority
- Full offline fallback required

The product must function fully without LLM access.

---

## 9. Out of Scope (v1)

- Full chat interface
- Voice input/output
- Emotion detection
- Productivity analytics
- Cloud sync
- Mobile apps
- Social features

---

## 10. UX Rules

- No modal dialogs
- No onboarding walkthroughs
- No tutorials or tooltips
- Default behavior must be acceptable without configuration
- Settings accessible only via tray/menu

---

## 11. Performance & Privacy

### Performance Targets
- CPU usage: <2% idle
- RAM usage: <100MB
- Startup time: <2 seconds

### Privacy
- No screen recording
- No keystroke logging
- No data collection by default

---

## 12. Platform Support

### v1
- Windows

### v2
- macOS

---

## 13. Monetization (Post-MVP)

- Free base version
- One-time Pro upgrade
- Personality / animation packs
- Optional subscription for advanced integrations

No advertisements — ever.

---

## 14. Success Metrics

### Day-3 Validation
- User feels discomfort when the bot is off → Success
- User disables or hides the bot → Failure

### Week-1 Metrics
- Average daily runtime > 4 hours
- Reminders not muted

### Kill Criteria
If users consistently:
- Disable animations
- Mute reminders
- Hide the companion

→ Project should be stopped or reworked.

---

## 15. Development Phases

### Phase 0 — Proof
- Static overlay
- Idle animation only

### Phase 1 — MVP
- FSM behavior system
- One command
- One reminder

### Phase 2
- Sticky notes
- Expanded animations
- Personality tuning

---

## 16. Product North Star

> “The best compliment isn’t ‘this is useful’  
> It’s ‘I miss it when it’s not there.’”
