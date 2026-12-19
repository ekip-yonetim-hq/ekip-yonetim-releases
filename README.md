# Ekip Yönetim — Resmi Sürüm Paketleri & İndirme Merkezi

Bu depo, **Ekip Yönetim** masaüstü uygulamasının (macOS & Windows) herkese açık **kurulum paketlerini** (GitHub Releases) ve 7/24 aktif **resmi indirme sitesini** barındırır.

> **Güvenlik Notu:** Bu depoda kaynak kod veya ortam değişkeni (`.env`) bulunmaz. Tüm kurulum paketleri `SHA256SUMS.txt` doğrulama özetleriyle birlikte yayınlanır.

## Resmi İndirme Sayfası (7/24 Aktif)
- **Web Sitesi:** https://ekip-yonetim-hq.github.io/ekip-yonetim-releases/
- **Tüm Sürümler (Releases):** https://github.com/ekip-yonetim-hq/ekip-yonetim-releases/releases

## v1.0.0 Doğrudan İndirme & SHA-256 Doğrulama
| Platform | Dosya | SHA-256 |
| --- | --- | --- |
| **macOS (Apple Silicon)** | `Ekip-Yonetim-1.0.0-arm64.dmg` | `6879341c95b2a62355f850a94046880ce1ad5b0b34db1461bc1da717cdd4f9c3` |
| **Windows 10 / 11 (64-bit)** | `Ekip-Yonetim-1.0.0-x64.zip` | `33f48d0b8e9efd14eb380adde93a16bfa0edf0e4ac773463d76d36bd2b052aeb` |
| **Doğrulama Listesi** | `SHA256SUMS.txt` | Releases sayfasından indirilebilir |

### İndirilen Dosyayı Doğrulama
- **macOS:** `shasum -a 256 ~/Downloads/Ekip-Yonetim-1.0.0-arm64.dmg`
- **Windows (PowerShell/CMD):** `certutil -hashfile Ekip-Yonetim-1.0.0-x64.zip SHA256`
