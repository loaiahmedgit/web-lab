import { nanoid } from 'nanoid';
const accounts = [{ id: '08a45dd424', balance: 502.30, type: 'Savings' },
{ id: 'a9e2465841', balance: 4100.00, type: 'Current' },
{ id: '7160dca601', balance: 34420.55, type: 'Current' },
{ id: '2efde49d9d', balance: 61023.69, type: 'Savings' }];


export function add(balance, type) {
    const id = nanoid(10);
    accounts.push({ id, balance: balance ?? 0, type: type ?? "current" });
    return id;
}
