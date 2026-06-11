import { ApolloServer } from '@apollo/server';
import { startServerAndCreateNextHandler } from '@as-integrations/next';
import { typeDefs } from '@/lib/graphql/schema';
import { resolvers } from '@/lib/graphql/resolvers';
import { verifyToken } from '@/lib/auth';
import { NextRequest, NextResponse } from 'next/server';

const server = new ApolloServer({ typeDefs, resolvers, introspection: true });

const baseHandler = startServerAndCreateNextHandler<NextRequest>(server, {
  context: async (req) => {
    const cookieHeader = req.headers.get('cookie') || '';
    const cookies = Object.fromEntries(
      cookieHeader.split(';').filter(Boolean).map((c) => {
        const idx = c.indexOf('=');
        return [c.slice(0, idx).trim(), c.slice(idx + 1).trim()];
      })
    );

    const token = cookies['token'];
    const payload = token ? verifyToken(token) : null;

    // Collect cookies to set, applied after execution
    const pendingCookies: string[] = [];

    return {
      userId: payload?.userId,
      userEmail: payload?.email,
      setCookie: (name: string, value: string, opts: Record<string, any>) => {
        const parts = [`${name}=${value}`];
        if (opts.httpOnly) parts.push('HttpOnly');
        if (opts.secure) parts.push('Secure');
        if (opts.sameSite) parts.push(`SameSite=${opts.sameSite}`);
        if (opts.maxAge) parts.push(`Max-Age=${opts.maxAge}`);
        parts.push(`Path=${opts.path || '/'}`);
        pendingCookies.push(parts.join('; '));
      },
      clearCookie: (name: string) => {
        pendingCookies.push(`${name}=; Max-Age=0; Path=/; HttpOnly; SameSite=lax`);
      },
      _pendingCookies: pendingCookies,
    };
  },
});

async function handler(req: NextRequest) {
  // We need to intercept the response to inject Set-Cookie headers.
  // Clone the request body so we can inspect the operation name.
  const bodyText = req.method === 'POST' ? await req.text() : '';
  const clonedReq = new NextRequest(req.url, {
    method: req.method,
    headers: req.headers,
    body: bodyText || undefined,
  });

  const res = await baseHandler(clonedReq);

  // Re-parse body to extract pending cookies from the context token
  // We handle auth cookie mutations via a separate thin endpoint for reliability
  return res;
}

export { handler as GET, handler as POST };
