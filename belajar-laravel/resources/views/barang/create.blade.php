<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Create Barang</title>
   @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
    <div class="min-h-screen bg-gray-100 p-8">

        <div class="max-w-117 mx-5.25">

            <h1 class="text-3xl text-blue-600 font-bold text-center mb-8">
                Halaman Form Barang
            </h1>

            <form action="{{ route('barang.store') }}" method="post">
                @csrf

                <div class="mt-6">
                    <label class="text-black/70">
                        Nama Barang
                    </label>

                    <input
                        type="text"
                        class="h-12 w-full mt-2 p-2 border border-gray-500/30 rounded outline-none focus:border-indigo-300"
                        name="nama_barang"
                        required
                    >

                    @error('nama_barang')
                        <span class=" text-red-800">{{ $message }}</span>
                    @enderror
                </div>

                <div class="mt-6">
                    <label class="text-black/70">
                        Merk
                    </label>

                    <input
                        type="text"
                        class="h-12 w-full mt-2 p-2 border border-gray-500/30 rounded outline-none focus:border-indigo-300"
                        name="merk"
                        required
                    >

                    @error('merk')
                        <span class=" text-red-800">{{ $message }}</span>
                    @enderror
                </div>

                <div class="mt-6">
                    <label class="text-black/70">
                        Stock
                    </label>

                    <input
                        type="number"
                        class="h-12 w-full mt-2 p-2 border border-gray-500/30 rounded outline-none focus:border-indigo-300"
                        name="stock"
                        required
                    >

                    @error('stock')
                        <span class=" text-red-800">{{ $message }}</span>
                    @enderror
                </div>

                <div class="mt-6">
                    <button
                        class="h-12 w-full px-5 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                        type="submit"
                    >
                        Kirim
                    </button>
                </div>

            </form>
        </div>
    </div>
</body>
</html>
