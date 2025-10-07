import { Link, router } from '@inertiajs/react';
import { useState } from 'react';

const toInputValue = (s) => {
  if (!s) return '';
  const d = new Date(s);
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

export default function Form({ reservation }) {
  const isEdit = !!reservation;

  const [data, setData] = useState({
    customer_name: reservation?.customer_name ?? '',
    phone: reservation?.phone ?? '',
    party_size: reservation?.party_size ?? 1,
    reserved_at: isEdit ? toInputValue(reservation.reserved_at) : '',
    status: reservation?.status ?? 'pending',
  });

  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setProcessing(true);
    setErrors({});

    const url = isEdit ? `/reservations/${reservation.id}` : '/reservations';
    const method = isEdit ? 'put' : 'post';

    router[method](url, data, {
      onError: (err) => setErrors(err),
      onFinish: () => setProcessing(false),
      onSuccess: () => router.visit('/reservations'),
      preserveScroll: true,
    });
  };

  return (
    <div className="max-w-xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">{isEdit ? 'Edit' : 'New'} Reservation</h1>

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block text-sm">Customer name</label>
          <input
            className="w-full border rounded p-2"
            value={data.customer_name}
            onChange={e => setData({ ...data, customer_name: e.target.value })}
          />
          {errors.customer_name && <div className="text-sm text-red-600">{errors.customer_name}</div>}
        </div>

        <div>
          <label className="block text-sm">Phone</label>
          <input
            className="w-full border rounded p-2"
            value={data.phone}
            onChange={e => setData({ ...data, phone: e.target.value })}
            placeholder="+84123456789"
          />
          {errors.phone && <div className="text-sm text-red-600">{errors.phone}</div>}
        </div>

        <div>
          <label className="block text-sm">Party size</label>
          <input
            type="number"
            min={1}
            max={50}
            className="w-full border rounded p-2"
            value={data.party_size}
            onChange={e => setData({ ...data, party_size: Number(e.target.value) })}
          />
          {errors.party_size && <div className="text-sm text-red-600">{errors.party_size}</div>}
        </div>

        <div>
          <label className="block text-sm">Reserved at</label>
          <input
            type="datetime-local"
            className="w-full border rounded p-2"
            value={data.reserved_at}
            onChange={e => setData({ ...data, reserved_at: e.target.value })}
          />
          {errors.reserved_at && <div className="text-sm text-red-600">{errors.reserved_at}</div>}
        </div>

        <div>
          <label className="block text-sm">Status</label>
          <select
            className="w-full border rounded p-2"
            value={data.status}
            onChange={e => setData({ ...data, status: e.target.value })}
          >
            <option value="pending">pending</option>
            <option value="confirmed">confirmed</option>
            <option value="seated">seated</option>
            <option value="canceled">canceled</option>
          </select>
          {errors.status && <div className="text-sm text-red-600">{errors.status}</div>}
        </div>

        <div className="flex gap-2">
          <button
            disabled={processing}
            className="rounded bg-blue-600 text-white px-4 py-2"
          >
            {isEdit ? 'Update' : 'Create'}
          </button>
          <Link href="/reservations" className="px-4 py-2 rounded border">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
