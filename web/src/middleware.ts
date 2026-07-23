import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const TEMP_PASSWORD = "THEPACE26";

function isLocalhost(hostname: string | null) {
  return hostname === "localhost" || hostname === "127.0.0.1";
}

function unauthorizedResponse() {
  return new NextResponse("Authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="The Pace Running", charset="UTF-8"',
      "Cache-Control": "no-store",
    },
  });
}

export function middleware(request: NextRequest) {
  if (isLocalhost(request.nextUrl.hostname)) {
    return NextResponse.next();
  }

  const authorization = request.headers.get("authorization");

  if (!authorization?.startsWith("Basic ")) {
    return unauthorizedResponse();
  }

  try {
    const encoded = authorization.split(" ")[1] ?? "";
    const decoded = atob(encoded);
    const [, password = ""] = decoded.split(":");

    if (password === TEMP_PASSWORD) {
      return NextResponse.next();
    }
  } catch {
    return unauthorizedResponse();
  }

  return unauthorizedResponse();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};
