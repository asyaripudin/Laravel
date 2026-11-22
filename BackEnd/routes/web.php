<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'application' => 'Laravel REST API',
        'status' => 'Online',
        'message' => 'API is running successfully.'
    ]);
     //return redirect('/api/swagger');
    //return view('welcome');
});
