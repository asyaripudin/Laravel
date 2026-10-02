<?php

namespace App;

use OpenApi\Attributes as OA;

#[OA\Info(
    title: 'WebApp API',
    version: '1.0.0',
    description: 'API WebApp Laravel'
)]
#[OA\Server(
     url: 'https://api-laravel-ten.vercel.app',
     description: 'Production Server'
    //url: 'http://127.0.0.1:8001',
    //description: 'Local Development Server'
)]
#[OA\SecurityScheme(
    securityScheme: 'bearerAuth',
    type: 'http',
    scheme: 'bearer',
    bearerFormat: 'JWT'
)]
class OpenApi
{
}
