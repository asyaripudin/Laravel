<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Document</title>
</head>
<body>
     <h1>Data Produk</h1>
     <p>Data Produk yang kami miliki:</p>
      @if (session('Failed')){
        <span>Dilarang akses! {{ session('Failed')}}</span>

      }
      @endif

     <table>
        <th>Name</th>
        <th>Brand</th>
        <tbody>
            @foreach($products as $product)
                <tr>
                    <td>{{$product->item_name}}</td>
                    <td>{{$product->brand}}</td>
                </tr>
            @endforeach

        </tbody>
     </table>

     <table>
   <th>Name</th>
   <th>Brand</th>
   <tbody>
       @forelse($products as $product)
           <tr>
               <td>{{$product->item_name}}</td>
               <td>{{$product->brand}}</td>
           </tr>
           @empty
                <tr>
                    <td colspan="2">Data tidak ditemukan</td>
                </tr>
       @endforelse
   </tbody>
</table>
</body>
</html>
