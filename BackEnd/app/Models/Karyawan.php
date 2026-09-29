<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Karyawan extends Model
{
    protected $table = 'karyawans';

    protected $fillable = [
        'nik',
        'nama',
        'jenis_kelamin',
        'tempat_lahir',
        'tanggal_lahir',
        'status',
        'alamat',
        'email',
        'no_telp',
        'photo',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(
            User::class,
            'nik',
            'nik'
        );
    }
}
