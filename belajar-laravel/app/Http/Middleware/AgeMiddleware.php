<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AgeMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $umur = 10;
        if($umur >= 18){
            return $next($request);//mengijinknan akses route yang dituju
        }
        //handle saat umur dibawah 18 tahun
        return back()->with('Failed', 'Umur kamu belum mencukupi');
    }
}
