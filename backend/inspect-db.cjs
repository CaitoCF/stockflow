const Database = require('better-sqlite3');

const db = new Database('./database.sqlite', { readonly: true });

console.table(db.prepare("PRAGMA table_info('product')").all());

db.close();