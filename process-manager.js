import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { tasklist } = require('tasklist');
const { taskkill } = require('taskkill');

export async function getNodeProcesses() {
    try {
        const list = await tasklist({ filter: ['IMAGENAME eq node.exe'] });
        return Array.isArray(list) ? list : [];
    } catch (err) {
        throw new Error(`Ошибка при получении списка процессов: ${err.message}`);
    }
}

export async function killAllNodeProcesses() {
    const processes = await getNodeProcesses();
    const currentPid = process.pid;
    const pids = (processes || [])
        .map(p => Number(p.pid))
        .filter(n => Number.isFinite(n) && n !== currentPid);

    if (pids.length === 0) {
        return;    
    }

    await taskkill(pids, { force: true });
}
