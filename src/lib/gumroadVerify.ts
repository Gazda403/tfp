export const GUMROAD_VERIFY_ENDPOINT = 'https://api.gumroad.com/v2/licenses/verify';

export interface GumroadApiResponse {
  success?: boolean;
  uses?: number;
  message?: string;
  purchase?: {
    refunded?: boolean;
    chargebacked?: boolean;
    disputed?: boolean;
    email?: string;
    created_at?: string;
  };
}

export interface VerifyGuideLicenseResult {
  ok: boolean;
  status: number;
  error?: string;
  uses?: number;
  preview?: boolean;
  verifiedAt?: string;
}

export async function verifyGuideGumroadLicense(
  rawLicenseKey: string,
  options?: {
    productIds?: string[];
    previewKey?: string;
    incrementUsesCount?: boolean;
    fetchImpl?: typeof fetch;
  }
): Promise<VerifyGuideLicenseResult> {
  const licenseKey = rawLicenseKey.trim();
  if (!licenseKey) {
    return {
      ok: false,
      status: 400,
      error: 'Please enter your Gumroad license key.',
    };
  }

  const previewKey = options?.previewKey?.trim();
  if (previewKey && licenseKey.toUpperCase() === previewKey.toUpperCase()) {
    return {
      ok: true,
      status: 200,
      preview: true,
      verifiedAt: new Date().toISOString(),
    };
  }

  const candidateProductIds = Array.from(
    new Set((options?.productIds ?? []).map((id) => id.trim()).filter(Boolean))
  );

  if (candidateProductIds.length === 0) {
    return {
      ok: false,
      status: 500,
      error:
        'Gumroad Product ID is not configured yet. Set GUMROAD_GUIDE_PRODUCT_ID in your environment variables.',
    };
  }

  const incrementUses = options?.incrementUsesCount ?? true;
  const fetchFn = options?.fetchImpl ?? fetch;

  try {
    let lastError =
      'License key not found for XeloFlow Income & Wealth Playbook. Double-check your Gumroad receipt.';

    for (const productId of candidateProductIds) {
      const formBody = new URLSearchParams({
        product_id: productId,
        license_key: licenseKey,
        increment_uses_count: incrementUses ? 'true' : 'false',
      });

      const res = await fetchFn(GUMROAD_VERIFY_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString(),
        cache: 'no-store',
      });

      const data = (await res.json()) as GumroadApiResponse;

      if (!res.ok || data.success !== true) {
        if (data.message) lastError = data.message;
        continue;
      }

      if (data.purchase?.refunded) {
        return {
          ok: false,
          status: 403,
          error: 'This license key was refunded and is no longer active.',
        };
      }

      if (data.purchase?.chargebacked || data.purchase?.disputed) {
        return {
          ok: false,
          status: 403,
          error: 'This license key is locked due to a payment dispute or chargeback.',
        };
      }

      return {
        ok: true,
        status: 200,
        uses: data.uses ?? 1,
        verifiedAt: new Date().toISOString(),
      };
    }

    return {
      ok: false,
      status: 400,
      error: lastError,
    };
  } catch {
    return {
      ok: false,
      status: 502,
      error:
        'Could not reach Gumroad to verify your key. Check your internet connection and try again.',
    };
  }
}
