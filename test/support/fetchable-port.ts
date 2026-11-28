import type { Server } from 'node:net'
import { createServer } from 'node:net'

// fetch() refuses these ports ("bad port"); hosts whose dynamic port range starts at 1024 can hand them out.
const FETCH_BLOCKED_PORTS = new Set([
  1, 7, 9, 11, 13, 15, 17, 19, 20, 21, 22, 23, 25, 37, 42, 43, 53, 69, 77, 79, 87, 95, 101, 102,
  103, 104, 109, 110, 111, 113, 115, 117, 119, 123, 135, 137, 139, 143, 161, 179, 389, 427, 465,
  512, 513, 514, 515, 526, 530, 531, 532, 540, 548, 554, 556, 563, 587, 601, 636, 989, 990, 993,
  995, 1719, 1720, 1723, 2049, 3659, 4045, 4190, 5060, 5061, 6000, 6566, 6665, 6666, 6667, 6668,
  6669, 6679, 6697, 10080
])

function listenOnce(server: Server): Promise<number> {
  return new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => {
      server.off('error', reject)
      const addr = server.address()
      if (addr === null || typeof addr === 'string') reject(new Error('no port'))
      else resolve(addr.port)
    })
  })
}

function close(server: Server): Promise<void> {
  return new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())))
}

export async function listenOnFetchablePort(server: Server): Promise<number> {
  for (;;) {
    const port = await listenOnce(server)
    if (!FETCH_BLOCKED_PORTS.has(port)) return port
    await close(server)
  }
}

export async function getFetchableFreePort(): Promise<number> {
  const server = createServer()
  const port = await listenOnFetchablePort(server)
  await close(server)
  return port
}
