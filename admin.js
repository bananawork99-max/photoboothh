<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport"
        content="width=device-width, initial-scale=1.0">
  <title>Admin Photo Booth</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #fff0f5;
      color: #59434c;
      padding: 20px;
    }

    .panel {
      max-width: 400px;
      margin: 40px auto;
      padding: 25px;
      background: white;
      border-radius: 24px;
      box-shadow: 0 5px 20px #e8cbd6;
    }

    h1 {
      text-align: center;
      color: #d77d9d;
    }

    input, button {
      width: 100%;
      box-sizing: border-box;
      padding: 12px;
      margin: 10px 0;
      border-radius: 12px;
    }

    input {
      border: 1px solid #e8cbd6;
    }

    button {
      background: #e99bb6;
      color: white;
      border: none;
      font-weight: bold;
    }
  </style>
</head>
<body>

  <div class="panel">
    <h1>Admin Photo Booth</h1>

    <label>Nama Photo Booth</label>
    <input id="boothName" type="text"
           value="Korean Photo Booth">

    <label>Countdown (detik)</label>
    <input id="countdown" type="number"
           value="3" min="1" max="30">

    <label>Jumlah Foto</label>
    <input id="photoCount" type="number"
           value="4" min="1" max="8">

    <button id="saveBtn">Simpan Pengaturan</button>

    <a href="index.html">Kembali ke halaman utama</a>
  </div>

  <script src="admin.js"></script>
</body>
</html>
