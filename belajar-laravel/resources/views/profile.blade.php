<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Profile</title>
</head>
<body>
      <h1>Ini Halaman profile</h1>
       @if (session('Failed')){
            <span>Dilarang akses! {{ session('Failed')}}</span>
       }
       @endif
      <a href="{{route('page.mobil')}}">Halaman Mobil</a>
</body>
</html>
