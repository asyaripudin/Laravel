<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MotorController extends Controller
{
    public function index()
    {
        return 'ini halaman index motor';
    }
    public function halamanPertama()
    {
        return 'ini halaman Pertama motor';
    }

    public function motor()
    {
        return 'ini halaman motor';
    }
    public function kirim(Request $request){
        return $request->all();
    }
}
