import { getNodeProcesses, killAllNodeProcesses } from "./process-manager.js";

async function main() {
    if (process.argv.length !== 3) {
        console.log("Всего 3 аргумента! Укажите команду list или kill");
        return;
    }

    const command = process.argv[2].toLowerCase();

    try {
        switch (command) {
            case 'list':
                await listNodeProcesses();
                break;
            case 'kill':
                await killNodeProcesses();
                break;
            default:
                console.log("Неизвестная команда.");
        }
    } catch (err) {
        console.log("Неожиданная ошибка:", err.message);
        process.exitCode = 1;
    }
}

async function listNodeProcesses() {
    const processes = await getNodeProcesses();
    if (processes.length === 0) {
        console.log("Процессы node.exe не найдены");
        return;
    }

    console.log(`Найдено процессов node.exe: ${processes.length}`);
    console.log(processes);
}

async function killNodeProcesses() {
    await killAllNodeProcesses();
    console.log("Все процессы node.exe завершены");
}

await main();
