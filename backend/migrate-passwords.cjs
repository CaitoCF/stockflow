const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('node:path');

const db = new Database(path.join(__dirname, 'database.sqlite'));

const users = db.prepare('SELECT id, password FROM "user"').all();

const updatePassword = db.prepare(
    'UPDATE "user" SET password = ? WHERE id = ?'
);

const migrate = db.transaction(() => {
    let migrated = 0;

    for (const user of users) {
        const isAlreadyHashed = /^\$2[aby]\$\d{2}\$/.test(user.password);

        if (isAlreadyHashed) {
            continue;
        }

        const hash = bcrypt.hashSync(user.password, 12);

        updatePassword.run(hash, user.id);

        migrated++;
    }

    return migrated;
});

const migrated = migrate();

console.log(`${migrated} senhas convertidas para bcrypt.`);

db.close();