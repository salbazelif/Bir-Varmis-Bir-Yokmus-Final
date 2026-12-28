# Bir Varmış Bir Yokmuş

Türk masallarının kısa özetlerini ve Google Colab üzerinde gerçekleştirilen metin analizini bir araya getiren web projesi.

## Çalıştırma
ZIP dosyasının tamamını açın; klasör içindeki index.html dosyasını Safari veya Chrome ile açın. Ana sayfa, masal özetleri ve analizler çevrimdışı çalışabilir. Kitap Keşfet özelliği internet bağlantısı gerektirir. CSS, JavaScript ve görsel dosyaları yerel olarak yüklenir. Klasör yapısını koruyun.

## Dosyalar
- index.html: sayfa yapısı
- style.css: özgün tasarım ve analiz bölümü
- script.js: özgün masal verileri, gezinme, arama, özetler ve analiz etiketleri
- assets/: orijinal karşılama görseli ve Colab'dan dışa aktarılan üç grafik
- colab/: orijinal analiz girdisi ve Colab'dan dışa aktarılan sonuç dosyaları

Colab analizi yeniden çalıştırmak için kendi indirdiğiniz .ipynb not defterini colab/ klasörüne ekleyin. Notebook'taki dosya yükleme hücresine colab/JAVASCRIPT_KODU.txt dosyasını yükleyebilirsiniz.


## API entegrasyonu
Open Library Search API: https://openlibrary.org/dev/docs/api/search

Kitap Keşfet sayfası, kullanıcı arama yaptığında https://openlibrary.org/search.json adresinden JSON biçiminde güncel kitap kayıtları getirir.
JavaScript fetch() ile q, fields ve limit parametreleri gönderilir. Türkçe filtresi seçiliyse arama sorgusuna language:tur eklenir. Gelen docs listesi, kitap adı, yazar, ilk yayın yılı ve varsa kapak bilgilerine sahip kartlara dönüştürülür. Kullanıcı isterse Open Library'deki eser kaydına geçebilir.
Tekrarlanan aramalar oturum içinde önbelleğe alınır. Ağ hatası, boş sonuç ve yüklenme durumları işlenir.
API anahtarı kullanılmaz. API amacı: masal okurlarına ilgili kitapları keşfetme olanağı vermek.

## Teslim öncesi
Google Colab not defteri colab/Bir_Varmis_Bir_Yokmus_Final_Analizi.ipynb dosyasında yer almaktadır. Çalıştırmak için Colab üzerinde açın ve dosya yükleme hücresinde colab/JAVASCRIPT_KODU.txt dosyasını seçin.
