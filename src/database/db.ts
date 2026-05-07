import { openDatabaseAsync, SQLiteDatabase } from 'expo-sqlite';

// Variável privada que guarda a conexão aberta.
// Fica fora da função para sobreviver entre chamadas (padrão singleton).
// Enquanto o app estiver rodando, é null apenas antes do primeiro getDb().
let database: SQLiteDatabase | null = null;

// getDb retorna sempre a MESMA conexão com o banco.
// Se ainda não foi aberta, abre agora. Se já foi, reutiliza.
export async function getDb(): Promise<SQLiteDatabase> {
    if (database !== null) {
        return database;
    }

    // openDatabaseAsync cria (ou abre) o arquivo vivafit.db no dispositivo.
    database = await openDatabaseAsync('vivafit.db');

    return database;
}
