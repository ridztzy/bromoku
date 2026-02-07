# 🌐 SETUP NEXT.JS KE DOMAIN UTAMA (bromoboom.com)

**Update:** 29 Januari 2026

---

## ✅ STATUS SAAT INI

- ✅ Subdomain `next.bromoboom.com` sudah jalan (error 500 fixed!)
- 🎯 Target: Setup ke domain utama `bromoboom.com`

---

## 🎯 DUA PILIHAN DEPLOYMENT

### **PILIHAN 1: Pindahkan ke Domain Utama** (Replace isi bromoboom.com)

Next.js app akan jadi website utama di `bromoboom.com`

### **PILIHAN 2: Redirect Domain Utama ke Subdomain**

Domain `bromoboom.com` → otomatis redirect ke `next.bromoboom.com`

---

## 📁 STRUKTUR FOLDER DI cPANEL

Pahami dulu struktur folder:

```
/home/bromoboo/
├── public_html/              ← Domain utama: bromoboom.com
│   ├── index.html
│   ├── .htaccess
│   └── next/                 ← Subdomain: next.bromoboom.com
│       ├── .htaccess
│       ├── server.js
│       ├── .next/
│       └── ...
```

---

# 🚀 PILIHAN 1: Pindahkan Next.js ke Domain Utama

> ⚠️ **WARNING:** Ini akan **menghapus/replace** website yang ada di `bromoboom.com` sekarang!

## STEP-BY-STEP:

### **STEP 1: Backup Website Lama (PENTING!)**

**Di cPanel Terminal:**

```bash
# Backup semua file di public_html (kecuali folder next)
cd /home/bromoboo
tar -czf backup_public_html_$(date +%Y%m%d).tar.gz \
  --exclude='public_html/next' \
  public_html/

# Cek backup berhasil
ls -lh backup_public_html_*.tar.gz
```

---

### **STEP 2: Pindahkan Next.js ke Root Domain**

**Opsi A - Copy (Lebih Aman):**

```bash
cd /home/bromoboo

# Copy semua file dari folder next ke public_html
cp -r public_html/next/* public_html/
cp -r public_html/next/.* public_html/ 2>/dev/null || true

# TAPI JANGAN override .htaccess dulu!
# Kita akan edit manual
```

**Opsi B - Move (Menghapus subdomain):**

```bash
cd /home/bromoboo

# Backup dulu
mv public_html public_html_backup_$(date +%Y%m%d)

# Rename folder next jadi public_html
mv public_html_backup_*/next public_html
```

---

### **STEP 3: Update .htaccess untuk Domain Utama**

**Edit file:**

`/home/bromoboo/public_html/.htaccess`

**ISI FILE:**

```apache
# DO NOT REMOVE. CLOUDLINUX PASSENGER CONFIGURATION BEGIN
PassengerAppRoot "/home/bromoboo/public_html"
PassengerBaseURI "/"
PassengerNodejs "/home/bromoboo/nodevenv/public_html/20/bin/node"
PassengerAppType node
PassengerStartupFile server.js
PassengerAppLogFile "/home/bromoboo/logs/bromoboom_passenger.log"
PassengerEnabled on
PassengerAppEnv production
# DO NOT REMOVE. CLOUDLINUX PASSENGER CONFIGURATION END

# Additional configuration
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Don't rewrite files or directories
  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^ - [L]
</IfModule>
```

**PERUBAHAN PENTING:**

- ✅ Ganti `PassengerAppRoot` dari `/home/bromoboo/public_html/next` → `/home/bromoboo/public_html`
- ✅ Ganti `PassengerNodejs` dari `.../next/20/...` → `.../public_html/20/...`
- ✅ Ganti log file path

---

### **STEP 4: Setup Node.js App untuk Domain Utama**

**Di cPanel → Setup Node.js App:**

1. **Create/Edit Application** dengan setting:

| Setting                      | Value                                         |
| ---------------------------- | --------------------------------------------- |
| **Node.js version**          | 20.x                                          |
| **Application mode**         | Production                                    |
| **Application root**         | `/home/bromoboo/public_html`                  |
| **Application URL**          | `bromoboom.com`                               |
| **Application startup file** | `server.js`                                   |
| **Passenger log file**       | `/home/bromoboo/logs/bromoboom_passenger.log` |

2. **Environment Variables:**

| Key        | Value        |
| ---------- | ------------ |
| `NODE_ENV` | `production` |

3. Klik **"Run NPM Install"**

4. Klik **"Restart"**

---

### **STEP 5: Update Domain Pointing (Jika Perlu)**

**Di cPanel → Domains:**

- Pastikan `bromoboom.com` pointing ke `/home/bromoboo/public_html`
- Pastikan `www.bromoboom.com` juga pointing ke sana (atau setup redirect)

---

### **STEP 6: Test!**

Akses:

- `https://bromoboom.com`
- `https://www.bromoboom.com`

---

# 🔄 PILIHAN 2: Redirect Domain Utama ke Subdomain

> Lebih aman! Domain utama tetap ada, tapi redirect ke subdomain yang sudah jalan.

## STEP-BY-STEP:

### **STEP 1: Edit .htaccess di Domain Utama**

**File:** `/home/bromoboo/public_html/.htaccess`

**ISI FILE:**

```apache
# Redirect semua traffic dari bromoboom.com ke next.bromoboom.com
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Exclude subdomain 'next' dari redirect
  RewriteCond %{HTTP_HOST} ^next\.bromoboom\.com$ [NC]
  RewriteRule ^ - [L]

  # Redirect bromoboom.com dan www.bromoboom.com ke next.bromoboom.com
  RewriteCond %{HTTP_HOST} ^(www\.)?bromoboom\.com$ [NC]
  RewriteRule ^(.*)$ https://next.bromoboom.com/$1 [R=301,L]
</IfModule>
```

---

### **STEP 2: Test Redirect**

Akses `https://bromoboom.com` → harus otomatis redirect ke `https://next.bromoboom.com`

---

# 🎯 REKOMENDASI

## **Untuk Jangka Panjang: PILIHAN 1** (Pindah ke Domain Utama)

**Kenapa?**

- ✅ Lebih professional (domain utama langsung)
- ✅ Better SEO
- ✅ Lebih simple (gak perlu maintain 2 setup)
- ✅ User gak perlu redirect

## **Untuk Testing/Temporary: PILIHAN 2** (Redirect)

**Kenapa?**

- ✅ Aman, website lama masih ada jika butuh rollback
- ✅ Cepat setup
- ✅ Gak perlu modify banyak file

---

# 🔍 TROUBLESHOOTING

## Jika redirect loop terjadi:

```bash
# Clear .htaccess di public_html
mv /home/bromoboo/public_html/.htaccess /home/bromoboo/public_html/.htaccess.backup
```

## Jika domain utama tidak berubah:

```bash
# Clear browser cache atau test di incognito mode
# Atau flush DNS:
```

**Windows:**

```powershell
ipconfig /flushdns
```

---

# 📊 CHECKLIST

## Untuk PILIHAN 1 (Pindah ke Domain Utama):

- [ ] Backup website lama
- [ ] Copy/Move file Next.js ke `/home/bromoboo/public_html`
- [ ] Update `.htaccess` (ubah path)
- [ ] Setup Node.js App untuk `bromoboom.com`
- [ ] Run NPM Install
- [ ] Restart Passenger
- [ ] Test domain utama

## Untuk PILIHAN 2 (Redirect):

- [ ] Edit `.htaccess` di `/home/bromoboo/public_html`
- [ ] Tambahkan redirect rule
- [ ] Test redirect

---

# 🆘 BANTUAN

**Jika ada error, cek log:**

```bash
# Log untuk domain utama
tail -100 /home/bromoboo/logs/bromoboom_passenger.log

# Log untuk subdomain
tail -100 /home/bromoboo/logs/nextnew_passenger.log

# Apache error log
tail -100 /home/bromoboo/logs/error_log
```

---

**Pilih salah satu opsi, lalu kita execute! 🚀**
