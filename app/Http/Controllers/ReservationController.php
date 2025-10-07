<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReservationController extends Controller
{
    // validate rules theo đề
    private function rules(): array {
        return [
            'customer_name' => 'required|string|max:100',
            'phone'        => ['required', 'regex:/^\+?\d{8,15}$/'],
            'party_size'   => 'required|integer|min:1|max:50',
            'reserved_at'  => 'required|date|after_or_equal:now',
            'status'       => 'required|in:pending,confirmed,seated,canceled',
        ];
    }

    public function index(Request $request)
    {
        $search = $request->string('search')->toString();
        $status = $request->string('status')->toString();

        $query = Reservation::query();

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('customer_name', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%");
            });
        }

        if ($status !== '') {
            $query->where('status', $status);
        }

        $reservations = $query
            ->orderBy('reserved_at', 'asc')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Reservations/Index', [
            'reservations' => $reservations,
            'filters' => [
                'search' => $search,
                'status' => $status,
            ],
        ]);
    }

    public function create()
    {
        return Inertia::render('Reservations/Form', [
            'reservation' => null,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate($this->rules());
        Reservation::create($data);

        return redirect()
            ->route('reservations.index')
            ->with('success', 'Created successfully.');
    }

    public function edit(Reservation $reservation)
    {
        return Inertia::render('Reservations/Form', [
            'reservation' => $reservation,
        ]);
    }

    public function update(Request $request, Reservation $reservation)
    {
        $data = $request->validate($this->rules());
        $reservation->update($data);

        return redirect()
            ->route('reservations.index')
            ->with('success', 'Updated successfully.');
    }

    public function destroy(Reservation $reservation)
    {
        $reservation->delete();

        return redirect()
            ->back()
            ->with('success', 'Deleted successfully.');
    }
}
