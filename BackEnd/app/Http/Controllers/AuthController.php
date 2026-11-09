<?php

namespace App\Http\Controllers;

use Illuminate\Http\{JsonResponse, Request};
use Illuminate\Support\Facades\Hash;
use Symfony\Component\HttpFoundation\Cookie;

use App\Models\User;
use OpenApi\Attributes as OA;
use PHPOpenSourceSaver\JWTAuth\Facades\JWTAuth;

class AuthController extends Controller
{
    #[OA\Post(
        path: '/api/login',
        summary: 'Login pengguna',
        description: 'Login menggunakan NIK dan password untuk mendapatkan JWT token.',
        tags: ['Authentication'],
        requestBody: new OA\RequestBody(
            required: true,
            content: new OA\JsonContent(
                required: ['nik', 'password'],
                properties: [
                    new OA\Property(
                        property: 'nik',
                        type: 'string',
                        example: '2025000001'
                    ),
                    new OA\Property(
                        property: 'password',
                        type: 'string',
                        format: 'password',
                        example: 'admin123'
                    )
                ]
            )
        ),
        responses: [
            new OA\Response(
                response: 200,
                description: 'Login berhasil',
                content: new OA\JsonContent(
                    properties: [
                        new OA\Property(
                            property: 'message',
                            type: 'string',
                            example: 'Login berhasil'
                        ),
                        new OA\Property(
                            property: 'token',
                            type: 'string',
                            example: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...'
                        ),
                        new OA\Property(
                            property: 'token_type',
                            type: 'string',
                            example: 'Bearer'
                        ),
                        new OA\Property(
                            property: 'expires_in',
                            type: 'integer',
                            example: 3600
                        )
                    ]
                )
            ),
            new OA\Response(
                response: 401,
                description: 'NIK atau password salah'
            ),
            new OA\Response(
                response: 422,
                description: 'Validasi gagal'
            )
        ]
    )]
    public function login(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'nik' => 'required|string',
            'password' => 'required|string',
        ]);

        $user = User::where('nik', $credentials['nik'])
            ->where('is_active', true)
            ->first();

        if (!$user || !Hash::check($credentials['password'], $user->password)) {
            return response()->json([
                'message' => 'NIK atau password salah'
            ], 401);
        }

        $token = JWTAuth::claims([
            'nik' => $user->nik,
            'username' => $user->username,
            'role' => $user->role,
        ])->fromUser($user);

        // Update tanggal dan waktu login terakhir
        $user->last_login = now();
        $user->save();

        return response()->json([
            'message' => 'Login berhasil',
            'user' => [
                'nik' => $user->nik,
                'username' => $user->username,
                'role' => $user->role,
            ],
            'token' => $token,
        ])
            ->withCookie(cookie(
                'token',
                $token,
                60,
                '/',
                null,
                true, //default false =>secure
                true, //http only
                false,
                'None'
            ))
            ->withCookie(cookie(
                'nik',
                $user->nik,
                60,
                '/',
                null,
                true, //secure
                true, //http only
                false,
                'Lax'
            ))
            ->withCookie(cookie(
                'username',
                $user->username,
                60,
                '/',
                null,
                true, //secure
                true, //http only
                false,
                'Lax'
            ))
            ->withCookie(cookie(
                'role',
                $user->role,
                60,
                '/',
                null,
                true, //secure
                true, //http only
                false,
                'Lax'
            ));



        /*
        return response()->json([
            'message' => 'Login berhasil',
            'token' => $token,
            'token_type' => 'Bearer',
            'expires_in' => 3600,
            'user' => [
                'nik' => $user->nik,
                'username' => $user->username,
                'role' => $user->role,
            ],
        ]);
        */
    }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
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
