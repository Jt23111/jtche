import { NextRequest, NextResponse } from 'next/server';
import { verifyPassphrase, checkRateLimit, recordFailedAttempt, resetAttempts, generateSessionToken } from '@/lib/security';

const SESSION_COOKIE_NAME = "aureus_admin_session";

/**
 * GET Handler - Verify current session status
 */
export async function GET(req: NextRequest) {
  const sessionCookie = req.cookies.get(SESSION_COOKIE_NAME);

  if (!sessionCookie || !sessionCookie.value) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  return NextResponse.json({ authenticated: true, session: sessionCookie.value });
}

/**
 * POST Handler - Login verification with rate limiting
 */
export async function POST(req: NextRequest) {
  try {
    const clientIp = req.headers.get('x-forwarded-for') || '127.0.0.1';
    
    // Check Brute Force Rate Limit Status
    const limitStatus = checkRateLimit(clientIp);
    if (limitStatus.isLocked) {
      const remainingMins = Math.ceil(limitStatus.remainingMs / 60000);
      return NextResponse.json(
        {
          success: false,
          error: `Security Lockout Active: Too many failed attempts. Try again in ${remainingMins} minute(s).`,
          isLocked: true,
          remainingMs: limitStatus.remainingMs
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { passphrase } = body;

    if (!passphrase || typeof passphrase !== 'string') {
      return NextResponse.json(
        { success: false, error: "Security Passphrase is required" },
        { status: 400 }
      );
    }

    const isValid = verifyPassphrase(passphrase);

    if (!isValid) {
      const attemptResult = recordFailedAttempt(clientIp);
      if (attemptResult.isLocked) {
        return NextResponse.json(
          {
            success: false,
            error: "Security Lockout Triggered: Maximum 5 failed attempts exceeded. Access locked for 15 minutes.",
            isLocked: true,
            remainingAttempts: 0
          },
          { status: 429 }
        );
      }

      return NextResponse.json(
        {
          success: false,
          error: `Invalid Security Passphrase. ${attemptResult.remainingAttempts} attempt(s) remaining.`,
          isLocked: false,
          remainingAttempts: attemptResult.remainingAttempts
        },
        { status: 401 }
      );
    }

    // Passphrase is valid -> Reset attempts store
    resetAttempts(clientIp);

    const token = generateSessionToken();
    const response = NextResponse.json({ success: true, message: "Security Authentication Granted" });

    // Set secure HTTPOnly cookie
    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 8 * 60 * 60 // 8 hours session expiry
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Internal Security Engine Error" },
      { status: 500 }
    );
  }
}

/**
 * DELETE Handler - Terminate Session (Logout)
 */
export async function DELETE() {
  const response = NextResponse.json({ success: true, message: "Session Terminated" });
  response.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 0
  });
  return response;
}
