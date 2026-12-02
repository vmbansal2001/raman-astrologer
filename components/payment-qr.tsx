import Image from "next/image";
import type { ContentImage } from "@/lib/types";

export function PaymentQr({ image }: { image: ContentImage }) {
  return (
    <section className="payment-qr" aria-label="UPI payment">
      <div className="payment-qr-copy">
        <span className="eyebrow">PAYMENT OPTIONS</span>
        <h2>Pay by UPI</h2>
        <p>
          Once your consultation details and fee are confirmed, scan this code
          with any UPI app to make your payment.
        </p>
      </div>
      <a
        className="payment-qr-image"
        href={image.src}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Image
          src={image.src}
          alt={image.alt || "UPI payment QR code for Acharya Raman Kamra"}
          width={image.width}
          height={image.height}
          unoptimized
        />
        <span>
          Open full-size QR code
          <span className="sr-only"> (opens in a new tab)</span>
        </span>
      </a>
    </section>
  );
}
