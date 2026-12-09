import { useCallback, useEffect, useState } from 'react';

export interface ChallengeState {
  question: string;
  token: string;
  loading: boolean;
}

export function useChallenge() {
  const [challenge, setChallenge] = useState<ChallengeState>({
    question: '',
    token: '',
    loading: true,
  });

  const refresh = useCallback(async () => {
    setChallenge((prev) => ({ ...prev, loading: true }));
    for (let attempt = 0; attempt < 4; attempt++) {
      try {
        const res = await fetch('/api/challenge', { cache: 'no-store' });
        const raw = await res.text();
        if (res.ok) {
          try {
            const data = JSON.parse(raw) as { question?: string; token?: string };
            if (data.question && data.token) {
              setChallenge({
                question: data.question,
                token: data.token,
                loading: false,
              });
              return;
            }
          } catch {
            // If warmup.html was returned while server was starting, retry shortly
            if (/Starting Server/i.test(raw) && attempt < 3) {
              await new Promise((r) => setTimeout(r, 1500));
              continue;
            }
          }
        }
        break;
      } catch {
        if (attempt < 3) {
          await new Promise((r) => setTimeout(r, 1500));
          continue;
        }
      }
    }
    setChallenge({
      question: '',
      token: '',
      loading: false,
    });
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { challenge, refresh };
}
