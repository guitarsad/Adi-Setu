import QRCode from "qrcode";

/** Generate a QR code as a PNG data URL (client-side). Tinted to the gov-blue theme. */
export function qrDataUrl(text: string): Promise<string> {
  return QRCode.toDataURL(text, {
    margin: 1,
    width: 240,
    color: { dark: "#13448F", light: "#FFFFFF" },
    errorCorrectionLevel: "M",
  });
}

/** The canonical public profile URL a QR/ID-card points at. */
export function publicProfileUrl(id: string): string {
  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://gitadisetu.vercel.app";
  return `${origin}/p/${id}`;
}
