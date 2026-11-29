import Link from 'next/link';
export default function PaymentSuccess() {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-green-600 mb-4">
            Demo Payment Status
          </h1>
          <p className="text-gray-600 mb-8">
            This storefront does not process payments.
          </p>
          <Link href="/" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }