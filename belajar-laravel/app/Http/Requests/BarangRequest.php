<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class BarangRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'nama_barang' => ['required', 'string', 'min:2', 'max:50'],
            'merk' => ['required', 'string', 'min:3', 'max:50'],
            'stock' => ['required', 'integer', 'min:0', 'max:999'],
        ];
    }
    public function messages()
    {
        return [

            'nama_barang.required' => 'Kolom Nama Barang wajib diisi',
            'nama_barang.string' => 'Nama Barang harus Abjad',
            'nama_barang.min' => 'Nama Barang minimal 3 karakter',
            'nama_barang.max' => 'Nama Barang Maksimal 50 karakter',
            'merk.required' => 'Merk Barang wajib diisi',
            'merk.string' => 'Merk harus abjad',
            'merk.min' => 'Merk Barang minimal 3 karakter',
            'merk.max' => 'Merk Barang maksimal 50 karakter',
            'stock.required' => 'Stock Barang wajib diisi',
            'stock.integer' => 'Stock harus angka',
            'stock.min' => 'Stock minimal 0',
            'stok.max' => 'Stock maksimal 999'
        ];
    }
}
