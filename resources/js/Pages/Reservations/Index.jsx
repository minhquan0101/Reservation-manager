import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function Index({ reservations, filters }) {
  const { flash } = usePage().props;
  const [search, setSearch] = useState(filters?.search ?? '');
  const [status, setStatus] = useState(filters?.status ?? '');


  useEffect(() => {
    const t = setTimeout(() => {
      router.get('/reservations', { search, status }, { preserveState: true, replace: true });
    }, 300);
    return () => clearTimeout(t);
  }, [search, status]);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Reservations</h1>

      {flash?.success && (
        <div className="rounded bg-green-100 p-3 text-green-800">{flash.success}</div>
      )}

      <div className="flex gap-2 items-end">
        <div className="flex-1">
          <label className="block text-sm">Search (name/phone)</label>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full border rounded p-2"
            placeholder="e.g. John or 0987..."
          />
        </div>
        <div>
          <label className="block text-sm">Status</label>
          <select
            value={status}
            onChange={e => setStatus(e.target.value)}
            className="border rounded p-2"
          >
            <option value="">All</option>
            <option value="pending">pending</option>
            <option value="confirmed">confirmed</option>
            <option value="seated">seated</option>
            <option value="canceled">canceled</option>
          </select>
        </div>
        <Link
          href="/reservations/create"
          className="ml-auto inline-block rounded bg-blue-600 text-white px-4 py-2"
        >
          New
        </Link>
      </div>

      <div className="border rounded">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50">
              <th className="p-2">Customer</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Party</th>
              <th className="p-2">Reserved At</th>
              <th className="p-2">Status</th>
              <th className="p-2"></th>
            </tr>
          </thead>
          <tbody>
            {reservations.data.map(r => (
              <tr key={r.id} className="border-t">
                <td className="p-2">{r.customer_name}</td>
                <td className="p-2">{r.phone}</td>
                <td className="p-2">{r.party_size}</td>
                <td className="p-2">
                  {new Date(r.reserved_at).toLocaleString()}
                </td>
                <td className="p-2 capitalize">{r.status}</td>
                <td className="p-2 text-right space-x-2">
                  <Link
                    href={`/reservations/${r.id}/edit`}
                    className="px-3 py-1 rounded border"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() =>
                      confirm('Delete this reservation?') &&
                      router.delete(`/reservations/${r.id}`)
                    }
                    className="px-3 py-1 rounded border text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {reservations.data.length === 0 && (
              <tr>
                <td className="p-4 text-center" colSpan={6}>No data</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex gap-2">
        {reservations.links.map((l, idx) => (
          <button
            key={idx}
            disabled={!l.url}
            onClick={() => l.url && router.visit(l.url)}
            className={`px-3 py-1 rounded border ${l.active ? 'bg-blue-600 text-white' : ''} ${!l.url ? 'opacity-50' : ''}`}
            dangerouslySetInnerHTML={{ __html: l.label }}
          />
        ))}
      </div>
    </div>
  );
}
