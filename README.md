# Ekip Yönetim — Resmi Sürüm Paketleri & İndirme Merkezi

Bu depo, **Ekip Yönetim** masaüstü uygulamasının (macOS & Windows) herkese açık **kurulum paketlerini** (GitHub Releases) ve 7/24 aktif **resmi indirme sitesini** barındırır.

> **Güvenlik Notu:** Bu depoda kaynak kod veya ortam değişkeni (`.env`) bulunmaz. Tüm kurulum paketleri `SHA256SUMS.txt` doğrulama özetleriyle birlikte yayınlanır.

## Resmi İndirme Sayfası (7/24 Aktif)
- **Web Sitesi:** https://ekip-yonetim-hq.github.io/ekip-yonetim-releases/
- **Tüm Sürümler (Releases):** https://github.com/ekip-yonetim-hq/ekip-yonetim-releases/releases

## v1.0.1 (En Güncel) Doğrudan İndirme & SHA-256 Doğrulama
| Platform | Dosya | SHA-256 |
| --- | --- | --- |
| **macOS (Apple Silicon)** | `Ekip-Yonetim-1.0.1-arm64.dmg` | `414ed42f4412bb501b57e1eaa4ba727bb371b8246f0529a8f28388c90e0aa1da` |
| **Windows 10 / 11 (64-bit)** | `Ekip-Yonetim-1.0.1-x64.zip` | `030ccab3f061d404f210fdc7f07aed432cc13ba66a56c2b8d53400281cbcfa52` |
| **Doğrulama Listesi** | `SHA256SUMS.txt` | Releases sayfasından indirilebilir |

### İndirilen Dosyayı Doğrulama
- **macOS:** `shasum -a 256 ~/Downloads/Ekip-Yonetim-1.0.1-arm64.dmg`
- **Windows (PowerShell/CMD):** `certutil -hashfile Ekip-Yonetim-1.0.1-x64.zip SHA256`
