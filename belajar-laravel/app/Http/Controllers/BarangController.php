<?php

namespace App\Http\Controllers;

use App\Http\Requests\BarangRequest;
use App\Models\Item;
use Illuminate\Http\Request;
use Symfony\Contracts\Service\Attribute\Required;

class BarangController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // $data='Ini mobil saya';
       /* $products = [
            (object) ['id' => 1, 'name' => 'Buku Laravel Dasar', 'price' => 50000],
            (object) ['id' => 2, 'name' => 'Mastering Eloquent ORM', 'price' => 75000],
            (object) ['id' => 3, 'name' => 'Membangun API dengan Laravel', 'price' => 65000],
            (object) ['id' => 4, 'name' => 'Panduan Livewire untuk Pemula', 'price' => 55000],
            (object) ['id' => 5, 'name' => 'Laravel Inertia & Vue.js', 'price' => 85000],
            (object) ['id' => 6, 'name' => 'Tips & Trik Optimasi Laravel', 'price' => 60000],
            (object) ['id' => 7, 'name' => 'Keamanan (Security) di Laravel', 'price' => 70000],
            (object) ['id' => 8, 'name' => 'Belajar TDD dengan PHPUnit', 'price' => 90000],
            (object) ['id' => 9, 'name' => 'Manajemen Database Laravel', 'price' => 45000],
            (object) ['id' => 10, 'name' => 'Deploy Laravel ke VPS', 'price' => 80000],
        ];*/

        $products = Item::all();
        return view('barang.index', [
            'products' => $products
            //'data' => $data
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return view('barang.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(BarangRequest $request)
    {
        $request->validated();
        return $request;
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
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
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
