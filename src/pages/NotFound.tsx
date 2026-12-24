import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="wrap grid min-h-[60vh] place-items-center py-16">
      <div className="text-center">
        <div className="mx-auto max-w-md -rotate-2 rounded-xl bg-stone p-8 shadow-xl ring-4 ring-inset ring-ink">
          <h1 className="text-4xl">Road closed</h1>
          <p lang="hi" className="mt-1 text-2xl font-bold">रास्ता बंद है</p>
        </div>
        <p className="mt-8 text-lg text-soft">There is no page at this address.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3"><Link className="btn-go" to="/">Back to the start</Link><Link className="btn-line" to="/careers">All careers</Link></div>
      </div>
    </div>
  );
}
