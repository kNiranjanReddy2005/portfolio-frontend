import { Link } from "react-router-dom";

export default function ThankYou() {
  return (
    <main className="grid min-h-[75vh] place-items-center bg-ink px-4 text-center">
      <div className="glass max-w-xl rounded-3xl p-10">
        <h1 className="text-4xl font-black text-white">Thank You!</h1>
        <p className="mt-4 text-slate-400">Your message has been sent successfully. Our team will contact you shortly.</p>
        <Link to="/" className="mt-8 inline-block rounded-full bg-blue-600 px-7 py-3 font-semibold text-white">
          Go to Home
        </Link>
      </div>
    </main>
  );
}
