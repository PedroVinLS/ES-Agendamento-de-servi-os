const { execSync } = require('child_process');
const { spawnSync } = require('child_process');

function runCommand(command, description, options = {}) {
    console.log(`\n➡️ ${description}...`);

    const result = spawnSync(command, {
        shell: true,
        encoding: 'utf8',
        env: process.env
    });

    if (result.stdout) {
        process.stdout.write(result.stdout);
    }

    if (result.stderr) {
        process.stderr.write(result.stderr);
    }

    if (result.error || result.status !== 0) {
        const output = `${result.stdout || ''}\n${result.stderr || ''}`;

        const alreadyExists =
            options.ignoreAlreadyExists &&
            (
                output.includes('already exists') ||
                output.includes('42P04')
            );

        if (alreadyExists) {
            console.log('⚠️ Banco de dados já existe. Prosseguindo...');
            return;
        }

        console.error(`❌ Erro ao ${description}`);

        if (result.error) {
            console.error(result.error.message);
        }

        process.exit(1);
    }
}


console.log('🚀 Iniciando setup do banco de dados...');

runCommand('npx sequelize-cli db:create', 'criar o banco de dados', { ignoreAlreadyExists: true });

runCommand('npx sequelize-cli db:migrate', 'rodar todas as migrations');

console.log('\n🎉 Banco de dados pronto e populado com sucesso!');
