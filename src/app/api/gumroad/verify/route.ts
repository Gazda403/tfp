import { NextResponse } from 'next/server';
import { verifyGuideGumroadLicense } from '@/lib/gumroadVerify';

export async function POST(request: Request) {
  let body: { licenseKey?: string };
  try {
    body = (await request.json()) as { licenseKey?: string };
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  const productIds = [
    process.env.GUMROAD_GUIDE_PRODUCT_ID || '',
    process.env.GUMROAD_BUNDLE_PRODUCT_ID || '',
  ].filter(Boolean);

  const result = await verifyGuideGumroadLicense(body.licenseKey ?? '', {
    productIds,
    previewKey: process.env.GUIDE_PREVIEW_KEY,
    incrementUsesCount: true,
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: result.status }
    );
  }

  return NextResponse.json({
    ok: true,
    uses: result.uses,
    preview: result.preview ?? false,
    verifiedAt: result.verifiedAt,
  });
}
