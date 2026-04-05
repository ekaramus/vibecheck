// src/features/entries/api/testUtils.ts
import { vi } from "vitest";

export function createMockSupabase({
  user = { id: "user-1", email: "test@example.com" },
  userError = null,
  queryResult = { data: null, error: null },
}: {
  user?: { id: string; email?: string } | null;
  userError?: { message: string } | null;
  queryResult?: { data: unknown; error: { message: string } | null };
}) {
  const maybeSingle = vi.fn().mockResolvedValue(queryResult);
  const single = vi.fn().mockResolvedValue(queryResult);

  const order = vi.fn().mockResolvedValue(queryResult);

  const lte = vi.fn().mockReturnValue({ order });
  const gte = vi.fn().mockReturnValue({ lte });

  const eqSecond = vi.fn().mockReturnValue({ maybeSingle, single, select: vi.fn().mockReturnValue({ single }) });
  const eqFirst = vi.fn().mockReturnValue({ eq: eqSecond, gte, maybeSingle, single, select: vi.fn().mockReturnValue({ single }) });

  const select = vi.fn().mockReturnValue({
    eq: eqFirst,
    gte,
    single,
    maybeSingle,
    order,
  });

  const insert = vi.fn().mockReturnValue({
    select: vi.fn().mockReturnValue({ single }),
  });

  const update = vi.fn().mockReturnValue({
    eq: vi.fn().mockReturnValue({
      eq: vi.fn().mockReturnValue({
        select: vi.fn().mockReturnValue({ single }),
      }),
    }),
  });

  const upsert = vi.fn().mockReturnValue({
    select: vi.fn().mockReturnValue({ single }),
  });

  const from = vi.fn().mockReturnValue({
    select,
    insert,
    update,
    upsert,
  });

  const auth = {
    getUser: vi.fn().mockResolvedValue({
      data: { user },
      error: userError,
    }),
  };

  return {
    client: {
      auth,
      from,
    },
    spies: {
      auth,
      from,
      select,
      insert,
      update,
      upsert,
      maybeSingle,
      single,
      order,
      gte,
      lte,
    },
  };
}