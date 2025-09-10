# AI-Based Frontend Assignment – Microfrontend Dashboard

## 👤 Candidate
**Name:** Vishant Dhameliya

---

## 📌 Overview
This project is a **microfrontend-based dashboard** using **React 18, TypeScript, and Webpack 5 Module Federation**.

It includes:
- **Shell** (host) – navigation, theme, event bus, error boundary
- **User** – CRUD user management
- **Analytics** – real-time charts
- **Notifications** – toast messages

Key features:
- Type-safe **global event bus** with wildcard pattern support
- Dynamic **runtime module loading**
- Shared **global theme**
- Error isolation with **Error Boundaries**
- **AI-assisted development** (see `AI_USAGE_LOG.md`)

---

## 🏗️ Architecture

### Module Federation
- **Shell (port 3001)** – loads remotes, provides theme + event bus.
- **User (port 3002)** – CRUD, publishes `user.*` events.
- **Analytics (port 3003)** – subscribes to user events, shows charts.
- **Notifications (port 3004)** – listens to `.error`, `.success`, `notification.*`.

### Event Bus
- Strong typing with TypeScript
- Wildcard subscription (e.g. `user.*`, `.error`)
- Safe execution (try/catch per callback)
- Automatic cleanup

---

## 🚌 Event Catalog

| Event Name           | Payload                                     | Publisher | Subscriber |
|----------------------|---------------------------------------------|-----------|------------|
| `user.created`       | `{ id: number; name: string }`             | User      | Analytics, Notifications |
| `user.updated`       | `{ id: number; name: string }`             | User      | Analytics, Notifications |
| `user.deleted`       | `{ id: number }`                           | User      | Analytics, Notifications |
| `user.selected`      | `{ id: number }`                           | User      | Shell, Analytics |
| `data.refresh`       | `undefined`                                | Shell     | Analytics |
| `theme.changed`      | `{ theme: "light" \| "dark" }`             | Shell     | All |
| `notification.show`  | `{ type: "success" \| "error", message: string }` | All | Notifications |
| `notification.clear` | `undefined`                                | All | Notifications |

---

## ⚡ Setup & Run

### Requirements
- Node.js 18+
- npm or yarn

### Run each module

#### Shell (port 3001)
```bash
cd shell
npm install
npm start




# AI Usage Log

## Prompt 1
**Task:** Setup project structure  
**User Prompt:** "please provide step by step and which file and folder we have to code..."  
**AI Response:** Detailed folder structure + MFE setup.  
**Action:** Implemented structure.

## Prompt 2
**Task:** Fix EventBus typing error  
**User Prompt:** "TS2322: Type 'Callback<EventMap[K]>[]' is not assignable..."  
**AI Response:** Suggested loosening typing with generic map.  
**Action:** Updated types, error resolved.

## Prompt 3
**Task:** Fix analytics dependency error  
**User Prompt:** "Module not found: Can't resolve 'react-is'"  
**AI Response:** Install `react-is` + types.  
**Action:** Installed, fixed.

## Prompt 4
**Task:** Add user update flow  
**User Prompt:** "how we can select user and update?"  
**AI Response:** Added `editId` state in UserForm and select callback.  
**Action:** Implemented, works.

## Prompt 5
**Task:** Notifications webpack error  
**User Prompt:** "ReferenceError: ModuleFederationPlugin is not defined"  
**AI Response:** Added correct import in webpack.config.js.  
**Action:** Implemented, fixed.

## Prompt 6
**Task:** Submission guide  
**User Prompt:** "how to submit above all those and also required files and all."  
**AI Response:** Provided full submission guide with repo structure.  
**Action:** Following to create README and AI log.
