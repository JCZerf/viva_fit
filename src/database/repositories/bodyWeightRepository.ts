import { getDb } from '../db';

export interface BodyWeightEntry {
    id?: number;
    date: string;
    value: number;
}

export async function saveWeight(value: number): Promise<void> {
    const db = await getDb();
    const date = new Date().toLocaleDateString('pt-BR').substring(0, 5);
    await db.runAsync(
        'INSERT INTO body_weight (date, value) VALUES (?, ?)',
        [date, value]
      );
}

export async function getWeightHistory(): Promise<BodyWeightEntry[]> {
    const db = await getDb();
    const results = await db.getAllAsync<BodyWeightEntry>(
        'SELECT * FROM body_weight ORDER BY id DESC LIMIT 50'
    );
    return results;
}