# Admin Dashboard

An admin dashboard for managing orders, built with React and ASP.NET Core.

## Tech Stack

**Frontend**

- React + TypeScript (Vite)
- Redux Toolkit + RTK Query (state management & data fetching)
- Tailwind CSS (styling)
- shadcn/ui + Radix UI (component primitives)
- Atomic Design (component architecture)

**Backend**

- ASP.NET Core 9 Web API (C#)
- In-memory persistence

## Prerequisites

- Node.js 20+
- .NET 9 SDK

## Getting Started

### Backend

```bash
cd backend/OrdersApi
dotnet run --launch-profile http
```

The API will be available at `http://localhost:5000`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## API Endpoints

| Method | Endpoint           | Description                                        |
| ------ | ------------------ | -------------------------------------------------- |
| GET    | `/api/orders`      | List orders with pagination, sorting and filtering |
| GET    | `/api/orders/:id`  | Get a single order                                 |
| PUT    | `/api/orders/:id`  | Update an order                                    |
| POST   | `/api/orders/bulk` | Bulk update status                                 |

### Query Parameters for GET /api/orders

| Param       | Type   | Description                                         |
| ----------- | ------ | --------------------------------------------------- |
| `page`      | number | Page number (default: 1)                            |
| `pageSize`  | number | Items per page (default: 10)                        |
| `sortField` | string | Field to sort by (`title`, `status`, `createdAt`)   |
| `sortDir`   | string | Sort direction (`asc` / `desc`)                     |
| `search`    | string | Filter by title                                     |
| `status`    | string | Filter by status (`Active`, `Inactive`, `Archived`) |

## Architecture

### Component Structure (Atomic Design)

```
src/components/
  particles/   # Raw radix-ui wrappers (*Particle suffix) — only imported by atoms
  atoms/       # Project-level building blocks (*Atom suffix)
  molecules/   # Composed, often domain-aware components (*Molecule suffix)
  organisms/   # Complex UI sections composed of molecules and atoms (*Organism suffix)
  pages/       # Full screens — own all state wiring
```

**particles/** hold the raw radix-ui primitives for complex components (DropdownMenu, Select, Sheet). They are never imported directly by molecules or organisms — only by atoms.

**atoms/** are project abstractions over particles. `SelectAtom` takes an `options` array and handles composition internally; consumers never touch `SelectTrigger`, `SelectContent`, or `SelectItem`. `TableAtom` is a compound component exposing `TableAtom.Header`, `TableAtom.Body`, `TableAtom.Row`, `TableAtom.Head`, and `TableAtom.Cell` — one import, namespaced sub-parts.

**molecules/** compose atoms and may carry domain logic. `StatusBadgeMolecule` maps `OrderStatus` to badge variants. `SortableColumnHeaderMolecule` composes `TableAtom.Head` with sort icons and click handling. `OrderDetailDrawerMolecule` is a complete order-editing form in a drawer — classified as a molecule because it only composes atoms directly. These live in molecules rather than atoms because an atom should not import another atom.

**organisms/** are self-contained UI sections built from molecules and atoms. They are dumb — they receive all data and callbacks as props and contain no hooks or Redux access. `OrdersTableOrganism` composes the full table with sorting and selection. `OrdersToolbarOrganism` composes the filter bar and bulk action bar.

**OrdersPage** is the composition root: it reads from Redux, calls RTK Query hooks, and passes everything down as props.

### State Management

- **Server state** — RTK Query (`ordersApi`): caching, deduplication, loading/error lifecycle, automatic refetch on cache invalidation
- **UI state** — Redux slice (`tableSlice`): pagination, sorting, filters, row selection

Mutations (`updateOrder`, `bulkUpdateStatus`) use `invalidatesTags: ['Order']` to trigger automatic list refetch — no manual state sync needed. Filter, sort, and page changes reset `selectedIds` in the slice to prevent stale selections.
