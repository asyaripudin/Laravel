<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Str;

use App\Models\Location;
use Pest\Support\View;

class LocationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //$locations = Location::all();
       // $locations = Location::paginate(5);
        $locations = Location::withCount('items')->paginate(5);
        return view('locations.index', compact('locations'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {

        $request->validate([
            'location' => ['string', 'required', 'min:3', 'max:30'],
            'size' => ['required', 'in:small,medium,large'],
            'notes' => ['nullable']
        ]);

        $simpan = [
            'uuid' => Str::uuid(),
            'location_name' => $request->location,
            'size' => $request->size,
            'notes' => $request->notes
        ];

        Location::create($simpan);
        return back()->with('success', 'Location have been Created');
    }

    /**
     * Display the specified resource.
     */
    public function show($param)
    {
        $data = Location::where('uuid', $param)->firstOrFail();
        return View('locations.detail', compact('data'));
        //return $data;
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $param)
    {
        $request->validate([
            'location' => ['string', 'required', 'min:3', 'max:30'],
            'size' => ['required', 'in:small,medium,large'],
            'notes' => ['nullable']
        ]);
        $simpan = [
            'uuid' => Str::uuid(),
            'location_name' => $request->location,
            'size' => $request->size,
            'notes' => $request->notes
        ];

        $data=Location::where('uuid', $param)->first();
        $data->update($simpan);
        return redirect()->route('locations.show', $data->uuid)->with('success','Data have been updated');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($param)
    {
         $data=Location::where('uuid', $param)->first();
         $data->delete();
         return redirect()->route('locations.index')->with('success','Data have been deleted');
    }
}
