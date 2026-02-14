# 🎵 Cara Menambahkan Musik ke Website Valentine

## Langkah-langkah:

### 1. **Siapkan File Musik**

- Pilih lagu romantis favorit Anda
- Format yang didukung: **MP3**, WAV, OGG
- Rekomendasi: gunakan format MP3 untuk kompatibilitas terbaik

### 2. **Rename File Musik**

Ada 2 pilihan:

#### Opsi A: Ganti nama file musik Anda

- Rename file musik Anda menjadi: `romantic-song.mp3`
- Letakkan file tersebut di folder yang sama dengan `index.html`

#### Opsi B: Ubah kode HTML

- Buka file `index.html`
- Cari baris ini (sekitar baris 33-36):
  ```html
  <audio id="bg-music" loop>
    <source src="romantic-song.mp3" type="audio/mpeg" />
  </audio>
  ```
- Ganti `romantic-song.mp3` dengan nama file musik Anda
- Contoh: jika file Anda bernama `mylove.mp3`, ubah menjadi:
  ```html
  <source src="mylove.mp3" type="audio/mpeg" />
  ```

### 3. **Struktur Folder**

Pastikan struktur folder Anda seperti ini:

```
valentine-website/
├── index.html
├── style.css
├── script.js
└── romantic-song.mp3  ← File musik Anda di sini
```

## ⚙️ Fitur Music Player:

✅ **Auto-play**: Musik akan otomatis diputar ketika user membuka halaman pesan (jika browser mengizinkan)

✅ **Looping**: Musik akan diputar terus-menerus secara otomatis

✅ **Kontrol Manual**: Tombol musik muncul di pojok kanan bawah

- 🎵 = Musik sedang diputar
- 🔇 = Musik di-pause

✅ **Responsive**: Tombol musik akan menyesuaikan ukuran di perangkat mobile

## 🎨 Kustomisasi (Opsional):

### Mengubah Posisi Tombol Musik

Buka `style.css`, cari `.music-player` dan ubah:

```css
.music-player {
  bottom: 30px; /* Jarak dari bawah */
  right: 30px; /* Jarak dari kanan */
}
```

### Mengubah Ukuran Tombol

Cari `.music-btn` di `style.css`:

```css
.music-btn {
  width: 70px; /* Ubah ukuran */
  height: 70px; /* Ubah ukuran */
}
```

## 🔧 Troubleshooting:

**Q: Musik tidak auto-play?**  
A: Beberapa browser memblokir auto-play. User harus klik tombol musik untuk memutar.

**Q: Musik tidak muncul/error?**  
A: Pastikan:

- Nama file dan path benar
- File musik ada di folder yang sama dengan index.html
- Format file benar (MP3 recommended)

**Q: Ingin musik mulai dari pertengahan?**  
A: Tambahkan `#t=30` di akhir src untuk mulai dari detik ke-30:

```html
<source src="romantic-song.mp3#t=30" type="audio/mpeg" />
```

## 💡 Tips:

- Pilih lagu yang tidak terlalu keras
- Durasi 3-5 menit ideal untuk website
- Compress file musik jika terlalu besar (gunakan audacity atau online converter)
- Test di berbagai browser (Chrome, Firefox, Safari)

---

**Selamat mencoba! 💕**
