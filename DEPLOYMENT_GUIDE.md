# 🚀 Panduan Deploy Next.js ke Domenesia cPanel

## ❗ Penyebab Error 500 yang Sering Terjadi

1. **File `.htaccess` tidak ada atau salah konfigurasi**
2. **Folder `.next` (build result) tidak di-upload**
3. **`node_modules` tidak lengkap atau tidak ada**
4. **Versi Node.js tidak kompatibel (minimal 18.18+)**
5. **File tidak di-upload ke direktori yang benar**
6. **Environment variables tidak di-set**

---

## 📋 Langkah-Langkah Deploy (LENGKAP)

### **Langkah 1: Build Lokal** 🏗️

```bash
# Build aplikasi secara lokal
npm run build

# Pastikan build berhasil tanpa error
# Folder .next akan terbuat
```

### **Langkah 2: Persiapan File Upload** 📦

**File/Folder yang HARUS di-upload:**

- ✅ `.htaccess` (file baru yang sudah dibuat)
- ✅ `.next/` (hasil build - PENTING!)
- ✅ `app/`
- ✅ `components/`
- ✅ `data/`
- ✅ `i18n/`
- ✅ `messages/`
- ✅ `public/`
- ✅ `types/`
- ✅ `middleware.ts`
- ✅ `next.config.mjs`
- ✅ `next-env.d.ts`
- ✅ `package.json`
- ✅ `package-lock.json`
- ✅ `postcss.config.js`
- ✅ `server.js`
- ✅ `tailwind.config.js` atau `tailwind.config.ts`
- ✅ `tsconfig.json`
- ✅ `.env.production` (jika ada)

**File/Folder yang TIDAK perlu di-upload:**

- ❌ `node_modules/` (akan di-install di server)
- ❌ `.git/`
- ❌ `.gitignore`
- ❌ `README.md`
- ❌ File `.zip`

### **Langkah 3: Upload via cPanel File Manager** 📤

1. **Login ke cPanel Domenesia**
2. **Buka File Manager**
3. **Navigasi ke `public_html/` atau subdomain folder**
4. **Hapus semua file lama** (backup dulu jika perlu)
5. **Upload semua file/folder yang diperlukan**
   - Gunakan fitur "Upload" atau FTP (FileZilla)
   - **PASTIKAN folder `.next` ter-upload dengan lengkap!**

### **Langkah 4: Set Versi Node.js di cPanel** ⚙️

1. **Buka "Setup Node.js App" di cPanel**
2. **Klik "Create Application"**
3. **Set konfigurasi:**
   - **Node.js version:** `18.18` atau lebih tinggi (minimal)
   - **Application mode:** `Production`
   - **Application root:** `/home/username/public_html` (sesuaikan)
   - **Application URL:** domain Anda (misal: `next.bromoboom.com`)
   - **Application startup file:** `server.js`
   - **Passenger log file:** biarkan default

4. **Klik "Create"**

### **Langkah 5: Install Dependencies di cPanel** 📥

**Di terminal cPanel atau SSH:**

```bash
# Masuk ke direktori aplikasi
cd ~/public_html

# Install dependencies di production mode
npm install --production

# ATAU jika masih error, install semua:
npm install
```

**ALTERNATIF:** Gunakan fitur "Run NPM Install" di cPanel Setup Node.js App

### **Langkah 6: Edit `.htaccess`** ✏️

Buka file `.htaccess` yang sudah dibuat, lalu **edit baris ini:**

```apache
PassengerAppRoot "/home/username/public_html"
```

**Ganti `/home/username/public_html` dengan path ABSOLUT Anda!**

Cara cek path absolut:

- Di cPanel File Manager, klik kanan folder → Properties
- Atau di terminal: `pwd`

Contoh:

```apache
PassengerAppRoot "/home/bromoboo/public_html"
```

### **Langkah 7: Cek Versi Node.js di Passenger** 🔍

Di `.htaccess`, pastikan path Node.js benar:

```apache
PassengerNodejs /usr/bin/node
```

**Cara cek path Node.js yang benar:**

Di terminal cPanel:

```bash
which node
# Output: /opt/alt/alt-nodejs18/root/usr/bin/node (contoh)
```

**Update `.htaccess` dengan path yang benar!**

Contoh untuk Domenesia:

```apache
# Untuk Node.js 18
PassengerNodejs /opt/alt/alt-nodejs18/root/usr/bin/node

# Atau untuk Node.js 20
PassengerNodejs /opt/alt/alt-nodejs20/root/usr/bin/node
```

### **Langkah 8: Restart Aplikasi** 🔄

**Cara 1 - Via cPanel:**

- Buka "Setup Node.js App"
- Klik tombol "Restart" pada aplikasi Anda

**Cara 2 - Via Terminal:**

```bash
mkdir -p tmp
touch tmp/restart.txt
```

**Cara 3 - Edit file dummy:**

- Edit file `server.js` (tambah spasi, lalu save)
- Passenger akan auto-restart

### **Langkah 9: Cek Error Log** 📊

**Jika masih error 500:**

1. **Cek error log Passenger:**

   ```bash
   tail -f ~/passenger.log
   # Atau
   tail -f ~/logs/passenger.log
   ```

2. **Cek error log Apache:**
   - Di cPanel → "Errors" → lihat latest errors

3. **Cek error log Node.js:**
   - Di cPanel → "Setup Node.js App" → klik "View Logs"

**Error umum dan solusinya:**

| Error                                   | Solusi                                       |
| --------------------------------------- | -------------------------------------------- |
| `Cannot find module 'next'`             | Run `npm install` di server                  |
| `EACCES permission denied`              | Set permission: `chmod -R 755 ~/public_html` |
| `Error: Cannot find module '.next/...'` | Upload folder `.next` yang lengkap           |
| `EADDRINUSE`                            | Port konflik, restart Passenger              |
| `Out of Memory`                         | Upgrade hosting plan atau optimalkan build   |

---

## 🛠️ Troubleshooting Tambahan

### Jika masih error setelah semua langkah:

**1. Cek Permission Files:**

```bash
# Set permission yang benar
cd ~/public_html
chmod 644 .htaccess
chmod 644 server.js
chmod 644 package.json
chmod -R 755 .next
```

**2. Pastikan Build Valid:**

```bash
# Di lokal, coba jalankan production build:
npm run build
npm run start

# Akses http://localhost:3000
# Jika jalan di lokal, berarti build OK
```

**3. Test Server.js Langsung:**

```bash
# Di terminal cPanel
cd ~/public_html
node server.js

# Lihat apakah ada error
```

**4. Cek Environment Variables:**

```bash
# Di terminal cPanel, cek environment
echo $NODE_ENV
echo $PORT
```

**5. Disable Output Compression (sementara):**

Di `.htaccess`, comment out bagian compression:

```apache
# <IfModule mod_deflate.c>
#   AddOutputFilterByType DEFLATE ...
# </IfModule>
```

---

## ✅ Checklist Deploy

Gunakan checklist ini untuk memastikan semua langkah sudah dilakukan:

- [ ] Build lokal berhasil (`npm run build`)
- [ ] Folder `.next` ter-upload lengkap
- [ ] File `.htaccess` sudah di-upload dan di-edit (path absolut)
- [ ] File `server.js` ter-upload
- [ ] `package.json` dan `package-lock.json` ter-upload
- [ ] Dependencies terinstall di server (`npm install`)
- [ ] Versi Node.js di cPanel >= 18.18
- [ ] Path Node.js di `.htaccess` sudah benar
- [ ] Application mode = `Production`
- [ ] Application startup file = `server.js`
- [ ] Passenger sudah di-restart
- [ ] File permissions sudah benar (755 untuk folder, 644 untuk file)
- [ ] Error log sudah dicek

---

## 📞 Jika Masih Error

**Hubungi support Domenesia dengan info:**

1. Error message lengkap dari error log
2. Versi Node.js yang digunakan
3. Screenshot konfigurasi "Setup Node.js App"
4. Isi error log Passenger

**Atau kirimkan error log ke saya untuk troubleshooting lanjutan!**

---

**Good luck! 🚀**
