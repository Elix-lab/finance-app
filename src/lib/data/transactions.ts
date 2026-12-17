/* 
Database operations for managing Transactions Table
Organized under the acronym CRUD
*/

import { db } from "@/db";
import { transactions } from "@/db/schema";
import { sql, eq, desc, and, type SQL } from "drizzle-orm";

// CREATE
// Create Transaction
export const createTx = async ({
  data,
}: {
  data: {
    userId: string;
    nature: "income" | "expense";
    title: string;
    category: string;
    amount: string;
    date: string;
  };
}) => {
  return await db.insert(transactions).values({
    userId: data.userId,
    nature: data.nature,
    title: data.title,
    category: data.category,
    amount: data.amount.toString(),
    date: data.date,
  });
};

// READ
// Get latest transactions
export const getLatestTxs = async (
  userId: string,
  transactionsLimit: number,
) => {
  const LatestTxs = await db
    .select()
    .from(transactions)
    .where(eq(transactions.userId, userId))
    .orderBy(desc(transactions.date), desc(transactions.createdAt))
    .limit(transactionsLimit);

  return LatestTxs;
};

// Get transaction
export const getSingleTx = async (userId: string, transactionId: string) => {
  const SingleTx = await db
    .select()
    .from(transactions)
    .where(
      and(eq(transactions.id, transactionId), eq(transactions.userId, userId)),
    );

  return SingleTx;
};

// Get total amount by nature
export const getSumByNature = async (userId: string) => {
  const result = await db
    .select({
      nature: transactions.nature,
      total: sql<number>`SUM(${transactions.amount})`.mapWith(String),
    })
    .from(transactions)
    .where(eq(transactions.userId, userId))
    .groupBy(transactions.nature);

  return {
    income: result.find((r) => r.nature === "income")?.total ?? "0",
    expenses: result.find((r) => r.nature === "expense")?.total ?? "0",
  };
};

// Get Available Balance (income - expenses)
export const getAvailableBalance = async (userId: string) => {
  const [result] = await db
    .select({
      balance: sql<number>`
      SUM(CASE WHEN ${transactions.nature} = 'income' THEN ${transactions.amount} ELSE 0 END) -
      SUM(CASE WHEN ${transactions.nature} = 'expense' THEN ${transactions.amount} ELSE 0 END)
      `.mapWith(String),
    })
    .from(transactions)
    .where(eq(transactions.userId, userId));

  return result.balance ?? "0";
};

// Get Available Balance, Total Income & Total Expenses
export const getFinanceSummary = async (userId: string) => {
  const [result] = await db
    .select({
      income:
        sql<number>`SUM(CASE WHEN ${transactions.nature} = 'income' THEN ${transactions.amount} ELSE 0 END)`.mapWith(
          String,
        ),
      expenses:
        sql<number>`SUM(CASE WHEN ${transactions.nature} = 'expense' THEN ${transactions.amount} ELSE 0 END)`.mapWith(
          String,
        ),
      availableBalance:
        sql<number>`SUM(CASE WHEN ${transactions.nature} = 'income' THEN ${transactions.amount} ELSE -${transactions.amount} END)`.mapWith(
          String,
        ),
    })
    .from(transactions)
    .where(eq(transactions.userId, userId));

  return {
    income: result.income ?? '0',
    expenses: result.expenses ?? '0',
    availableBalance: result.availableBalance ?? '0',
  };
}

// Get transactions
export const getTxs = async (userId:string ,rowNum:number = 20, offsetNum:number = 0, filters: Array<SQL>) => {
  const txs = await db
  .select()
  .from(transactions)
  .where(and(eq(transactions.userId, userId),...filters))
  .orderBy(desc(transactions.date), desc(transactions.createdAt))
  .limit(rowNum)
  .offset(offsetNum)

  return txs;
}

// UPDATE
// Update transaction
export const updateTx = async ({
  data,
}: {
  data: {
    id: string;
    userId: string;
    title: string;
    category: string;
    amount: string;
    date: string;
  };
}) => {
  return await db
    .update(transactions)
    .set({
      amount: data.amount,
      title: data.title,
      category: data.category,
      date: data.date,
    })
    .where(
      and(eq(transactions.userId, data.userId), eq(transactions.id, data.id)),
    );
};

// DELETE
// Delete transaction
export const deleteTx = async (userId: string, transactionId: string) => {
  return await db
    .delete(transactions)
    .where(
      and(eq(transactions.id, transactionId), eq(transactions.userId, userId)),
    );
};