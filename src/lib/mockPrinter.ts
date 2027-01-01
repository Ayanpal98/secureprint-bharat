export type MockPrintStatus = 'queued' | 'printing' | 'completed';
const pause = (duration: number) => new Promise((resolve) => window.setTimeout(resolve, duration));
export async function runMockPrint(onStatus: (status: MockPrintStatus) => void): Promise<void> {
  onStatus('queued'); await pause(650); onStatus('printing'); await pause(1100); onStatus('completed');
}
