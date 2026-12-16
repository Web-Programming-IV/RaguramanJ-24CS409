import { io } from 'socket.io-client';
import { getStoredToken } from './client.js';

export const SOCKET_URL = (
  import.meta.env.VITE_SOCKET_URL || window.location.origin
).replace(/\/+$/, '');

export function createQuickBiteSocket() {
  const token = getStoredToken();
  return io(SOCKET_URL, {
    auth: { token },
    autoConnect: Boolean(token),
    reconnection: true,
    reconnectionAttempts: 10,
    reconnectionDelay: 1000,
    transports: ['websocket', 'polling'],
  });
}
