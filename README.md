# CashWell

A personal finance app to log income and expenses in seconds and always know where you stand.

**Live app:** [cash-well.vercel.app](https://cash-well.vercel.app) (sign in with Google)

## Features

- Add, edit and delete income and expenses
- Dashboard with available balance, total income, total expenses and latest transactions
- Search transactions by title, and filter them by date, amount and type
- Paginated transaction history
- Google sign-in, with each user's data kept separate
- Light and dark theme

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Data fetching | TanStack Query, Next.js Server Actions |
| Database | PostgreSQL on Supabase, Drizzle ORM |
| Authentication | Auth.js with Google |
| UI | Tailwind CSS, shadcn/ui |
| Hosting | Vercel |

## Technical decisions

- **Optimistic updates when adding a transaction.** The balance and the latest transactions change immediately, before the server answers. TanStack Query then refetches the real data.
- **Data ready on first render.** The dashboard prefetches its queries on the server and hydrates them on the client, so it doesn't start empty.
- **Filters live in the URL.** Search, filters and page number are URL parameters, so a filtered view survives a refresh.
- **Exact money math.** Amounts are stored as `numeric` in PostgreSQL and handled with `decimal.js`, which avoids floating-point rounding errors.
- **Access checked on the server.** Every Server Action verifies the session, and every transaction query is limited to the signed-in user.

## Project structure

```text
src/
├── _actions/     Server Actions: check the session and call the data layer
├── app/          Routes and layouts
├── components/   UI components
├── db/           Database connection and Drizzle schema
├── hooks/        TanStack Query queries and mutations
└── lib/          Auth setup, database queries and helpers
```

## Run it locally

You need Node.js, pnpm, a PostgreSQL database and Google OAuth credentials.

1. Clone the repository and install the dependencies:

   ```bash
   git clone https://github.com/Elix-lab/finance-app.git
   cd finance-app
   pnpm install
   ```

2. Create a `.env.local` file:

   ```env
   DATABASE_URL=
   AUTH_SECRET=
   AUTH_GOOGLE_ID=
   AUTH_GOOGLE_SECRET=
   ```

3. Create the `users` and `transactions` tables as defined in `src/db/schema`.

4. Start the app and open [http://localhost:3000](http://localhost:3000):

   ```bash
   pnpm dev
   ```

## Author

Cristian Serrón · [LinkedIn](https://www.linkedin.com/in/cristian-ser/) · [Portfolio](https://portfolio-three-alpha-vyr606wifk.vercel.app/)
