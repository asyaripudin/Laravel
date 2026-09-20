<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\{BarangController, MotorController};

Route::get('/', function () {
    return view('welcome');
});





Route::get('/mobil', function(){
    //return view('mobil');
})->name('page.mobil');

Route::get('mobil/{param}', function($param){
    $data=$param;
    return view('mobil', compact('data'));
    //return 'ini adalah detail halman mobil' .' '. $param;
});


Route::get('/motor', [MotorController::class, 'index']);//route tanpa nama
Route::get('/motor', [MotorController::class, 'index'])->name('motor.page');//route dengan nama route motor.page

Route::get('/motor', [MotorController::class, 'motor'])->name('motor');//motor:nama fungsi, ->name('motor'):nama route

Route::middleware('agemiddleware')->group(function(){
    Route::get('/motor', [MotorController::class, 'halamanPertama'])->name('motor.page');
    Route::get('/profile', function(){
    return view('profile');
})->name('page.profile');
});



Route::resource('/barang', BarangController::class);
Route::post('/kirim', [MotorController::class,'kirim'])->name('kirim');


