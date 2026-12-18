export const languages = {
  en: 'English',
  es: 'Español',
  pt: 'Português',
  fr: 'Français',
  it: 'Italiano',
  de: 'Deutsch',
  nl: 'Nederlands',
  pl: 'Polski',
  tr: 'Türkçe',
  id: 'Bahasa Indonesia',
  vi: 'Tiếng Việt',
  el: 'Ελληνικά',
  uk: 'Українська',
  ru: 'Русский',
  'zh-Hans': '简体中文',
  'zh-Hant': '繁體中文',
  ja: '日本語',
  ko: '한국어',
  hi: 'हिन्दी',
  ar: 'العربية',
  he: 'עברית'
}

// Keep each group aligned with the corresponding line in every translation.
const keys = `home|course|practice|reference|challenges|progress|search|all
step|previous|next|nextLesson|play|pause|restart
done|active|new|start|resume|browse|reset|cancel
confirm|theme|language|time|space|code|retry
week|byTopic|round|best|score|which|correct|incorrect
print|grid|list|headline|intro
noResults|lesson|topics|translation|unavailable|translating
dark|light|resetAll|close|untitled|practiceTip|challengeTip|completedRound|about`

const translations = {
  en: `Home|Lessons|Practice|Cheatsheets|Challenges|Progress|Search lessons|All topics
Step|Previous|Next|Next lesson|Play|Pause|Restart
Completed|In progress|Not started|Start learning|Resume|Browse topics|Reset progress|Cancel
Clear your lessons, saved steps and quiz scores on this device?|Change theme|Language|Time|Space|Pseudocode|Try again
Last 7 days|By topic|Round|Best score|Score|Which method fits this clue?|Correct|Try another approach
Print|Grid|List|Learn algorithms by tracing every move.|Explore how data changes, test your predictions and pick up where you left off.
No lessons found|Lesson|Topics|Translate lesson|This browser cannot translate lessons offline. Use its page translation feature if available.|Preparing translation…
Dark|Light|Reset all|Close|Overview|Identify an algorithm from a clue.|Predict the result of a new example.|Round complete|About`,

  es: `Inicio|Lecciones|Práctica|Guías rápidas|Retos|Progreso|Buscar lecciones|Todos los temas
Paso|Anterior|Siguiente|Siguiente lección|Reproducir|Pausar|Reiniciar
Completada|En curso|Sin empezar|Empezar a aprender|Continuar|Explorar temas|Restablecer progreso|Cancelar
¿Borrar las lecciones, los pasos guardados y las puntuaciones de los cuestionarios en este dispositivo?|Cambiar tema|Idioma|Tiempo|Espacio|Pseudocódigo|Reintentar
Últimos 7 días|Por tema|Ronda|Mejor puntuación|Puntuación|¿Qué método encaja con esta pista?|Correcto|Prueba otro enfoque
Imprimir|Cuadrícula|Lista|Aprende algoritmos siguiendo cada paso.|Observa cómo cambian los datos, comprueba tus predicciones y retoma el curso donde lo dejaste.
No se encontraron lecciones|Lección|Temas|Traducir lección|Este navegador no puede traducir las lecciones sin conexión. Usa su función de traducción de páginas si está disponible.|Preparando la traducción…
Oscuro|Claro|Restablecer todo|Cerrar|Resumen|Identifica un algoritmo a partir de una pista.|Predice el resultado de un ejemplo nuevo.|Ronda completada|Acerca de`,

  pt: `Início|Aulas|Prática|Guias rápidos|Desafios|Progresso|Buscar aulas|Todos os temas
Passo|Anterior|Próximo|Próxima aula|Reproduzir|Pausar|Reiniciar
Concluída|Em andamento|Não iniciada|Começar a aprender|Continuar|Explorar temas|Redefinir progresso|Cancelar
Apagar as aulas, os passos salvos e as pontuações dos testes neste dispositivo?|Mudar tema|Idioma|Tempo|Espaço|Pseudocódigo|Tentar de novo
Últimos 7 dias|Por tema|Rodada|Melhor pontuação|Pontuação|Qual método corresponde a esta dica?|Correto|Tente outra abordagem
Imprimir|Grade|Lista|Aprenda algoritmos acompanhando cada passo.|Veja como os dados mudam, teste suas previsões e continue de onde parou.
Nenhuma aula encontrada|Aula|Temas|Traduzir aula|Este navegador não consegue traduzir aulas sem conexão. Use a tradução de páginas do navegador, se disponível.|Preparando a tradução…
Escuro|Claro|Redefinir tudo|Fechar|Visão geral|Identifique um algoritmo a partir de uma dica.|Preveja o resultado de um novo exemplo.|Rodada concluída|Sobre`,

  fr: `Accueil|Leçons|Entraînement|Aide-mémoire|Défis|Progression|Rechercher une leçon|Tous les thèmes
Étape|Précédent|Suivant|Leçon suivante|Lire|Pause|Recommencer
Terminée|En cours|Non commencée|Commencer à apprendre|Reprendre|Explorer les thèmes|Réinitialiser la progression|Annuler
Effacer les leçons, les étapes enregistrées et les scores aux quiz sur cet appareil ?|Changer de thème|Langue|Temps|Espace|Pseudo-code|Réessayer
7 derniers jours|Par thème|Manche|Meilleur score|Score|Quelle méthode correspond à cet indice ?|Correct|Essayez une autre approche
Imprimer|Grille|Liste|Apprenez les algorithmes en suivant chaque étape.|Observez les données évoluer, vérifiez vos prédictions et reprenez là où vous en étiez.
Aucune leçon trouvée|Leçon|Thèmes|Traduire la leçon|Ce navigateur ne peut pas traduire les leçons hors connexion. Utilisez sa fonction de traduction de pages si elle est disponible.|Préparation de la traduction…
Sombre|Clair|Tout réinitialiser|Fermer|Vue d’ensemble|Identifiez un algorithme à partir d’un indice.|Prédisez le résultat d’un nouvel exemple.|Manche terminée|À propos`,

  it: `Home|Lezioni|Esercizi|Schede rapide|Sfide|Progressi|Cerca lezioni|Tutti gli argomenti
Passo|Precedente|Successivo|Lezione successiva|Riproduci|Pausa|Ricomincia
Completata|In corso|Da iniziare|Inizia a imparare|Riprendi|Esplora gli argomenti|Azzera i progressi|Annulla
Eliminare le lezioni, i passi salvati e i punteggi dei quiz su questo dispositivo?|Cambia tema|Lingua|Tempo|Spazio|Pseudocodice|Riprova
Ultimi 7 giorni|Per argomento|Turno|Punteggio migliore|Punteggio|Quale metodo corrisponde a questo indizio?|Corretto|Prova un altro approccio
Stampa|Griglia|Elenco|Impara gli algoritmi seguendo ogni passo.|Osserva come cambiano i dati, verifica le tue previsioni e riprendi da dove eri rimasto.
Nessuna lezione trovata|Lezione|Argomenti|Traduci lezione|Questo browser non può tradurre le lezioni offline. Usa la funzione di traduzione delle pagine, se disponibile.|Preparazione della traduzione…
Scuro|Chiaro|Azzera tutto|Chiudi|Panoramica|Identifica un algoritmo partendo da un indizio.|Prevedi il risultato di un nuovo esempio.|Turno completato|Informazioni`,

  de: `Startseite|Lektionen|Übungen|Spickzettel|Aufgaben|Fortschritt|Lektionen suchen|Alle Themen
Schritt|Zurück|Weiter|Nächste Lektion|Abspielen|Pause|Neu starten
Abgeschlossen|In Arbeit|Noch nicht begonnen|Jetzt lernen|Fortsetzen|Themen erkunden|Fortschritt zurücksetzen|Abbrechen
Lektionen, gespeicherte Schritte und Quizergebnisse auf diesem Gerät löschen?|Design ändern|Sprache|Zeit|Speicherplatz|Pseudocode|Erneut versuchen
Letzte 7 Tage|Nach Thema|Runde|Bestpunktzahl|Punktzahl|Welches Verfahren passt zu diesem Hinweis?|Richtig|Versuche einen anderen Ansatz
Drucken|Raster|Liste|Lerne Algorithmen kennen, Schritt für Schritt.|Beobachte, wie sich die Daten ändern, prüfe deine Vorhersagen und mach dort weiter, wo du aufgehört hast.
Keine Lektionen gefunden|Lektion|Themen|Lektion übersetzen|Dieser Browser kann Lektionen nicht offline übersetzen. Nutze die Seitenübersetzung des Browsers, falls verfügbar.|Übersetzung wird vorbereitet…
Dunkel|Hell|Alles zurücksetzen|Schließen|Überblick|Erkenne einen Algorithmus anhand eines Hinweises.|Sage das Ergebnis eines neuen Beispiels voraus.|Runde abgeschlossen|Über uns`,

  nl: `Start|Lessen|Oefenen|Spiekbriefjes|Uitdagingen|Voortgang|Lessen zoeken|Alle onderwerpen
Stap|Vorige|Volgende|Volgende les|Afspelen|Pauze|Opnieuw beginnen
Voltooid|Bezig|Nog niet begonnen|Begin met leren|Doorgaan|Onderwerpen verkennen|Voortgang wissen|Annuleren
Wil je de lessen, opgeslagen stappen en quizscores op dit apparaat wissen?|Thema wijzigen|Taal|Tijd|Geheugen|Pseudocode|Opnieuw proberen
Afgelopen 7 dagen|Per onderwerp|Ronde|Beste score|Score|Welke methode past bij deze aanwijzing?|Goed|Probeer een andere aanpak
Afdrukken|Raster|Lijst|Leer algoritmen door elke stap te volgen.|Bekijk hoe de gegevens veranderen, toets je voorspellingen en ga verder waar je gebleven was.
Geen lessen gevonden|Les|Onderwerpen|Les vertalen|Deze browser kan lessen niet offline vertalen. Gebruik de functie om pagina’s te vertalen als die beschikbaar is.|Vertaling voorbereiden…
Donker|Licht|Alles wissen|Sluiten|Overzicht|Herken een algoritme aan de hand van een aanwijzing.|Voorspel de uitkomst van een nieuw voorbeeld.|Ronde voltooid|Over`,

  pl: `Strona główna|Lekcje|Ćwiczenia|Ściągi|Wyzwania|Postępy|Szukaj lekcji|Wszystkie tematy
Krok|Wstecz|Dalej|Następna lekcja|Odtwórz|Pauza|Od początku
Ukończona|W toku|Nierozpoczęta|Zacznij naukę|Wznów|Przeglądaj tematy|Wyzeruj postępy|Anuluj
Usunąć lekcje, zapisane kroki i wyniki quizów na tym urządzeniu?|Zmień motyw|Język|Czas|Pamięć|Pseudokod|Spróbuj ponownie
Ostatnie 7 dni|Według tematu|Runda|Najlepszy wynik|Wynik|Która metoda pasuje do tej wskazówki?|Dobrze|Spróbuj innego podejścia
Drukuj|Siatka|Lista|Poznawaj algorytmy, śledząc każdy krok.|Obserwuj zmiany danych, sprawdzaj swoje przewidywania i wracaj do miejsca przerwania nauki.
Nie znaleziono lekcji|Lekcja|Tematy|Przetłumacz lekcję|Ta przeglądarka nie może tłumaczyć lekcji bez dostępu do internetu. Użyj funkcji tłumaczenia stron, jeśli jest dostępna.|Przygotowywanie tłumaczenia…
Ciemny|Jasny|Wyzeruj wszystko|Zamknij|Przegląd|Rozpoznaj algorytm na podstawie wskazówki.|Przewidź wynik nowego przykładu.|Runda zakończona|O projekcie`,

  tr: `Ana sayfa|Dersler|Alıştırmalar|Özetler|Zorlu sorular|İlerleme|Ders ara|Tüm konular
Adım|Önceki|Sonraki|Sonraki ders|Oynat|Duraklat|Yeniden başlat
Tamamlandı|Devam ediyor|Başlanmadı|Öğrenmeye başla|Devam et|Konuları incele|İlerlemeyi sıfırla|İptal
Bu cihazdaki dersleriniz, kayıtlı adımlarınız ve test puanlarınız silinsin mi?|Temayı değiştir|Dil|Zaman|Bellek|Sözde kod|Tekrar dene
Son 7 gün|Konuya göre|Tur|En yüksek puan|Puan|Bu ipucuna hangi yöntem uyuyor?|Doğru|Başka bir yaklaşım dene
Yazdır|Izgara|Liste|Her adımı takip ederek algoritmaları öğren.|Verilerin nasıl değiştiğini incele, tahminlerini test et ve kaldığın yerden devam et.
Ders bulunamadı|Ders|Konular|Dersi çevir|Bu tarayıcı dersleri çevrimdışı çeviremiyor. Varsa tarayıcının sayfa çevirisi özelliğini kullan.|Çeviri hazırlanıyor…
Koyu|Açık|Tümünü sıfırla|Kapat|Genel bakış|İpucundan yola çıkarak algoritmayı bul.|Yeni bir örneğin sonucunu tahmin et.|Tur tamamlandı|Hakkında`,

  id: `Beranda|Pelajaran|Latihan|Panduan ringkas|Tantangan|Progres|Cari pelajaran|Semua topik
Langkah|Sebelumnya|Berikutnya|Pelajaran berikutnya|Putar|Jeda|Mulai ulang
Selesai|Sedang dipelajari|Belum dimulai|Mulai belajar|Lanjutkan|Jelajahi topik|Atur ulang progres|Batal
Hapus pelajaran, langkah tersimpan, dan skor kuis di perangkat ini?|Ubah tema|Bahasa|Waktu|Ruang|Kode semu|Coba lagi
7 hari terakhir|Per topik|Ronde|Skor terbaik|Skor|Metode mana yang sesuai dengan petunjuk ini?|Benar|Coba cara lain
Cetak|Kisi|Daftar|Pelajari algoritma dengan mengikuti setiap langkah.|Amati perubahan data, uji prediksimu, dan lanjutkan dari langkah terakhir.
Pelajaran tidak ditemukan|Pelajaran|Topik|Terjemahkan pelajaran|Peramban ini tidak dapat menerjemahkan pelajaran secara luring. Gunakan fitur terjemahan halaman jika tersedia.|Menyiapkan terjemahan…
Gelap|Terang|Atur ulang semua|Tutup|Ringkasan|Kenali algoritma dari sebuah petunjuk.|Prediksi hasil dari contoh baru.|Ronde selesai|Tentang`,

  vi: `Trang chủ|Bài học|Luyện tập|Tài liệu tra nhanh|Thử thách|Tiến độ|Tìm bài học|Tất cả chủ đề
Bước|Trước|Tiếp|Bài tiếp theo|Phát|Tạm dừng|Chạy lại
Đã hoàn thành|Đang học|Chưa bắt đầu|Bắt đầu học|Tiếp tục|Khám phá chủ đề|Đặt lại tiến độ|Hủy
Xóa bài học, các bước đã lưu và điểm trắc nghiệm trên thiết bị này?|Đổi giao diện|Ngôn ngữ|Thời gian|Bộ nhớ|Mã giả|Thử lại
7 ngày qua|Theo chủ đề|Vòng|Điểm cao nhất|Điểm|Phương pháp nào phù hợp với gợi ý này?|Chính xác|Thử cách khác
In|Lưới|Danh sách|Học thuật toán bằng cách theo dõi từng bước.|Quan sát dữ liệu thay đổi, kiểm tra dự đoán và tiếp tục từ chỗ bạn đã dừng.
Không tìm thấy bài học|Bài học|Chủ đề|Dịch bài học|Trình duyệt này không thể dịch bài học khi ngoại tuyến. Hãy dùng tính năng dịch trang của trình duyệt nếu có.|Đang chuẩn bị bản dịch…
Tối|Sáng|Đặt lại tất cả|Đóng|Tổng quan|Nhận diện thuật toán qua một gợi ý.|Dự đoán kết quả của một ví dụ mới.|Đã hoàn thành vòng|Giới thiệu`,

  el: `Αρχική|Μαθήματα|Εξάσκηση|Σκονάκια|Προκλήσεις|Πρόοδος|Αναζήτηση μαθημάτων|Όλα τα θέματα
Βήμα|Προηγούμενο|Επόμενο|Επόμενο μάθημα|Αναπαραγωγή|Παύση|Επανεκκίνηση
Ολοκληρώθηκε|Σε εξέλιξη|Δεν ξεκίνησε|Ξεκίνα να μαθαίνεις|Συνέχεια|Εξερεύνηση θεμάτων|Μηδενισμός προόδου|Ακύρωση
Να διαγραφούν τα μαθήματα, τα αποθηκευμένα βήματα και οι βαθμολογίες των κουίζ σε αυτή τη συσκευή;|Αλλαγή θέματος|Γλώσσα|Χρόνος|Χώρος|Ψευδοκώδικας|Δοκίμασε ξανά
Τελευταίες 7 ημέρες|Ανά θέμα|Γύρος|Καλύτερη βαθμολογία|Βαθμολογία|Ποια μέθοδος ταιριάζει σε αυτό το στοιχείο;|Σωστά|Δοκίμασε άλλη προσέγγιση
Εκτύπωση|Πλέγμα|Λίστα|Μάθε αλγορίθμους παρακολουθώντας κάθε βήμα.|Δες πώς αλλάζουν τα δεδομένα, έλεγξε τις προβλέψεις σου και συνέχισε από εκεί που σταμάτησες.
Δεν βρέθηκαν μαθήματα|Μάθημα|Θέματα|Μετάφραση μαθήματος|Αυτό το πρόγραμμα περιήγησης δεν μπορεί να μεταφράσει μαθήματα εκτός σύνδεσης. Χρησιμοποίησε τη λειτουργία μετάφρασης σελίδων, αν υπάρχει.|Προετοιμασία μετάφρασης…
Σκούρο|Ανοιχτό|Επαναφορά όλων|Κλείσιμο|Επισκόπηση|Αναγνώρισε έναν αλγόριθμο από ένα στοιχείο.|Πρόβλεψε το αποτέλεσμα ενός νέου παραδείγματος.|Ο γύρος ολοκληρώθηκε|Σχετικά`,

  uk: `Головна|Уроки|Практика|Шпаргалки|Виклики|Прогрес|Пошук уроків|Усі теми
Крок|Назад|Далі|Наступний урок|Відтворити|Пауза|Почати заново
Завершено|У процесі|Не розпочато|Почати навчання|Продовжити|Переглянути теми|Скинути прогрес|Скасувати
Видалити уроки, збережені кроки й результати тестів на цьому пристрої?|Змінити тему|Мова|Час|Пам’ять|Псевдокод|Спробувати ще раз
Останні 7 днів|За темами|Раунд|Найкращий результат|Результат|Який метод відповідає цій підказці?|Правильно|Спробуйте інший підхід
Друк|Сітка|Список|Вивчайте алгоритми, відстежуючи кожен крок.|Спостерігайте за змінами даних, перевіряйте свої передбачення та продовжуйте з того місця, де зупинилися.
Уроків не знайдено|Урок|Теми|Перекласти урок|Цей браузер не може перекладати уроки без інтернету. Скористайтеся функцією перекладу сторінок, якщо вона доступна.|Підготовка перекладу…
Темна|Світла|Скинути все|Закрити|Огляд|Визначте алгоритм за підказкою.|Спрогнозуйте результат нового прикладу.|Раунд завершено|Про проєкт`,

  ru: `Главная|Уроки|Практика|Шпаргалки|Задачи|Прогресс|Поиск уроков|Все темы
Шаг|Назад|Далее|Следующий урок|Запустить|Пауза|Начать заново
Завершено|В процессе|Не начато|Начать обучение|Продолжить|Смотреть темы|Сбросить прогресс|Отмена
Удалить уроки, сохранённые шаги и результаты тестов на этом устройстве?|Сменить тему|Язык|Время|Память|Псевдокод|Попробовать снова
Последние 7 дней|По темам|Раунд|Лучший результат|Результат|Какой метод подходит под эту подсказку?|Верно|Попробуйте другой подход
Печать|Сетка|Список|Изучайте алгоритмы, отслеживая каждый шаг.|Следите за изменениями данных, проверяйте свои прогнозы и продолжайте с того места, где остановились.
Уроки не найдены|Урок|Темы|Перевести урок|Этот браузер не может переводить уроки без интернета. Воспользуйтесь функцией перевода страниц, если она доступна.|Подготовка перевода…
Тёмная|Светлая|Сбросить всё|Закрыть|Обзор|Определите алгоритм по подсказке.|Предскажите результат нового примера.|Раунд завершён|О проекте`,

  'zh-Hans': `首页|课程|练习|速查表|挑战|进度|搜索课程|全部主题
步骤|上一步|下一步|下一课|播放|暂停|重新开始
已完成|进行中|未开始|开始学习|继续学习|浏览主题|重置进度|取消
要清除此设备上的课程、保存的步骤和测验分数吗？|切换主题|语言|时间|空间|伪代码|重试
最近 7 天|按主题|回合|最高分|得分|哪种方法符合这条线索？|正确|试试另一种思路
打印|网格|列表|跟着每一步，学懂算法。|观察数据如何变化，验证你的预测，随时从上次停下的地方继续学习。
未找到课程|课程|主题|翻译课程|此浏览器无法离线翻译课程。如果浏览器支持网页翻译，请使用该功能。|正在准备翻译…
深色|浅色|全部重置|关闭|概览|根据线索识别算法。|预测新示例的运行结果。|本回合已完成|关于`,

  'zh-Hant': `首頁|課程|練習|速查表|挑戰|進度|搜尋課程|所有主題
步驟|上一步|下一步|下一課|播放|暫停|重新開始
已完成|進行中|尚未開始|開始學習|繼續學習|瀏覽主題|重設進度|取消
要清除此裝置上的課程、已儲存的步驟和測驗分數嗎？|切換佈景主題|語言|時間|空間|虛擬碼|再試一次
最近 7 天|依主題|回合|最高分|得分|哪種方法符合這條線索？|正確|試試別的思路
列印|格狀檢視|清單|跟著每個步驟學會演算法。|觀察資料如何變化，驗證你的預測，隨時從上次停下的地方繼續學習。
找不到課程|課程|主題|翻譯課程|此瀏覽器無法離線翻譯課程。如果瀏覽器支援網頁翻譯，請使用該功能。|正在準備翻譯…
深色|淺色|全部重設|關閉|總覽|根據線索辨識演算法。|預測新範例的執行結果。|本回合已完成|關於`,

  ja: `ホーム|レッスン|練習|早見表|チャレンジ|進捗|レッスンを検索|すべてのトピック
ステップ|前へ|次へ|次のレッスン|再生|一時停止|最初から
完了|学習中|未開始|学習を始める|再開|トピックを探す|進捗をリセット|キャンセル
この端末のレッスン、保存したステップ、クイズの得点を消去しますか？|テーマを変更|言語|時間|空間|擬似コード|もう一度試す
過去7日間|トピック別|ラウンド|最高得点|得点|このヒントに当てはまる手法はどれですか？|正解|別の方法を試しましょう
印刷|グリッド|リスト|一つひとつの動きを追ってアルゴリズムを学ぼう。|データの変化を観察し、予想が合っているか確かめましょう。いつでも続きから再開できます。
レッスンが見つかりません|レッスン|トピック|レッスンを翻訳|このブラウザではオフラインでレッスンを翻訳できません。ページ翻訳機能がある場合はそちらをご利用ください。|翻訳を準備中…
ダーク|ライト|すべてリセット|閉じる|概要|ヒントからアルゴリズムを当てましょう。|新しい例の実行結果を予想しましょう。|ラウンド終了|このサイトについて`,

  ko: `홈|수업|연습|요약표|도전 과제|학습 진도|수업 검색|모든 주제
단계|이전|다음|다음 수업|재생|일시 정지|처음부터
완료|진행 중|시작 전|학습 시작|이어서 학습|주제 둘러보기|진도 초기화|취소
이 기기의 수업, 저장된 단계, 퀴즈 점수를 지울까요?|테마 변경|언어|시간|공간|의사 코드|다시 시도
최근 7일|주제별|라운드|최고 점수|점수|이 단서에 맞는 방법은 무엇인가요?|정답입니다|다른 방법을 시도해 보세요
인쇄|격자|목록|한 단계씩 따라가며 알고리즘을 배워 보세요.|데이터가 어떻게 바뀌는지 살펴보고 예측이 맞는지 확인하세요. 언제든지 멈춘 곳부터 이어서 학습할 수 있어요.
수업을 찾을 수 없습니다|수업|주제|수업 번역|이 브라우저에서는 오프라인으로 수업을 번역할 수 없습니다. 페이지 번역 기능이 있다면 사용해 보세요.|번역 준비 중…
어둡게|밝게|모두 초기화|닫기|개요|단서를 보고 알고리즘을 맞혀 보세요.|새 예제의 결과를 예측해 보세요.|라운드 완료|소개`,

  hi: `होम|पाठ|अभ्यास|त्वरित संदर्भ|चुनौतियाँ|प्रगति|पाठ खोजें|सभी विषय
चरण|पिछला|अगला|अगला पाठ|चलाएँ|रोकें|फिर से शुरू करें
पूरा हुआ|जारी है|शुरू नहीं हुआ|सीखना शुरू करें|जारी रखें|विषय देखें|प्रगति रीसेट करें|रद्द करें
क्या इस डिवाइस से पाठ, सहेजे गए चरण और क्विज़ के अंक मिटा दें?|थीम बदलें|भाषा|समय|मेमोरी|छद्म कोड|फिर कोशिश करें
पिछले 7 दिन|विषय के अनुसार|दौर|सर्वाधिक अंक|अंक|इस संकेत से कौन-सी विधि मेल खाती है?|सही उत्तर|कोई और तरीका आज़माएँ
प्रिंट करें|ग्रिड|सूची|हर चरण को समझते हुए एल्गोरिदम सीखें।|देखें कि डेटा कैसे बदलता है, अपने अनुमान जाँचें और जहाँ छोड़ा था वहीं से आगे बढ़ें।
कोई पाठ नहीं मिला|पाठ|विषय|पाठ का अनुवाद करें|यह ब्राउज़र ऑफ़लाइन पाठों का अनुवाद नहीं कर सकता। अगर ब्राउज़र में पेज का अनुवाद करने की सुविधा है, तो उसका उपयोग करें।|अनुवाद की तैयारी हो रही है…
गहरा|हल्का|सब रीसेट करें|बंद करें|अवलोकन|संकेत से एल्गोरिदम पहचानें।|नए उदाहरण के परिणाम का अनुमान लगाएँ।|दौर पूरा हुआ|परिचय`,

  ar: `الرئيسية|الدروس|التدريب|أوراق مرجعية|التحديات|التقدم|البحث في الدروس|كل المواضيع
خطوة|السابق|التالي|الدرس التالي|تشغيل|إيقاف مؤقت|إعادة التشغيل
مكتمل|قيد التعلم|لم يبدأ|ابدأ التعلم|متابعة|تصفح المواضيع|إعادة ضبط التقدم|إلغاء
هل تريد مسح الدروس والخطوات المحفوظة ودرجات الاختبارات على هذا الجهاز؟|تغيير المظهر|اللغة|الوقت|المساحة|شبه الكود|حاول مجددًا
آخر ٧ أيام|حسب الموضوع|الجولة|أعلى نتيجة|النتيجة|ما الطريقة التي تناسب هذا التلميح؟|إجابة صحيحة|جرّب طريقة أخرى
طباعة|شبكة|قائمة|تعلّم الخوارزميات بتتبّع كل خطوة.|راقب كيف تتغير البيانات، واختبر توقعاتك، وتابع من حيث توقفت.
لم يتم العثور على دروس|درس|المواضيع|ترجمة الدرس|لا يستطيع هذا المتصفح ترجمة الدروس دون اتصال بالإنترنت. استخدم ميزة ترجمة الصفحات إذا كانت متاحة.|جارٍ تحضير الترجمة…
داكن|فاتح|إعادة ضبط الكل|إغلاق|نظرة عامة|تعرّف على الخوارزمية من خلال تلميح.|توقّع نتيجة مثال جديد.|اكتملت الجولة|حول الموقع`,

  he: `דף הבית|שיעורים|תרגול|דפי עזר|אתגרים|התקדמות|חיפוש שיעורים|כל הנושאים
צעד|הקודם|הבא|השיעור הבא|הפעלה|השהיה|התחלה מחדש
הושלם|בתהליך|טרם התחיל|להתחיל ללמוד|להמשיך|עיון בנושאים|איפוס ההתקדמות|ביטול
למחוק את השיעורים, הצעדים השמורים וציוני הבחנים במכשיר הזה?|שינוי ערכת הנושא|שפה|זמן|מקום|פסאודו קוד|ניסיון נוסף
7 הימים האחרונים|לפי נושא|סבב|השיא האישי|ניקוד|איזו שיטה מתאימה לרמז הזה?|תשובה נכונה|כדאי לנסות גישה אחרת
הדפסה|רשת|רשימה|לומדים אלגוריתמים צעד אחר צעד.|עוקבים אחר השינויים בנתונים, בודקים את התחזיות וממשיכים מהמקום שבו עצרתם.
לא נמצאו שיעורים|שיעור|נושאים|תרגום השיעור|הדפדפן הזה לא יכול לתרגם שיעורים ללא חיבור לאינטרנט. אפשר להשתמש בתרגום דפים אם התכונה זמינה בדפדפן.|התרגום בהכנה…
כהה|בהירה|איפוס הכול|סגירה|סקירה כללית|זהו אלגוריתם לפי רמז.|נסו לחזות את התוצאה של דוגמה חדשה.|הסבב הסתיים|אודות`
}

const groups = keys.split('\n').map(row => row.split('|'))
const dictionaries = new Map()
for (const locale of Object.keys(languages)) {
  const lines = translations[locale].split('\n')
  if (lines.length !== groups.length) throw new Error('Missing UI group for ' + locale)
  const strings = {}
  groups.forEach((group, i) => {
    const values = lines[i].split('|')
    if (values.length !== group.length || values.some(value => !value.trim())) {
      throw new Error('Incomplete UI group for ' + locale + ' at ' + group[0])
    }
    group.forEach((key, j) => { strings[key] = values[j] })
  })
  dictionaries.set(locale, strings)
}

export function words(code) {
  return dictionaries.get(code) ?? dictionaries.get('en')
}
