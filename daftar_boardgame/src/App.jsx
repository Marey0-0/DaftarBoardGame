import React, { useState } from 'react';
import './App.css';

const CommentItem = ({ comment, onDelete, onEdit }) => {
  return (
    <div className="comment-item">
      <div className="comment-content">
        <strong>{comment.userName}</strong>
        <p>{comment.text}</p>
      </div>
      <div className="comment-actions">
        <button className="btn-edit" onClick={() => onEdit(comment)}>Edit</button>
        <button className="btn-delete" onClick={() => onDelete(comment.id)}>Hapus</button>
      </div>
    </div>
  );
};

const GAME_DATA = [
  { id: 1, title: "Catan", players: "3-4", age: "10+", type: "Strategy", icon: "🎲", intro: "Catan adalah game legendaris tentang pembangunan peradaban di pulau terpencil.", background: "Para penjelajah telah tiba di pulau Catan yang kaya sumber daya. Kamu adalah salah satu pemukim yang berusaha menguasai pulau ini melalui perdagangan dan pembangunan.", longGuide: "1. Lempar dadu untuk menentukan sumber daya.\n2. Kumpulkan kayu, bata, gandum, wol, dan bijih.\n3. Bangun jalan dan pemukiman.\n4. Berdagang dengan pemain lain.\n5. Capai 10 poin kemenangan.", shopLink: "https://www.tokopedia.com/search?q=catan+board+game" },
  { id: 2, title: "Exploding Kittens", players: "2-5", age: "7+", type: "Card Game", icon: "🐈", intro: "Game kartu Russian Roulette yang sangat lucu dengan tema kucing.", background: "Di dunia ini, kucing bisa meledak kapan saja. Jangan sampai kamu yang memegang kartu itu!", longGuide: "1. Ambil kartu dari tumpukan.\n2. Jika dapat kucing meledak, kamu kalah.\n3. Gunakan 'Defuse' untuk selamat.\n4. Gunakan kartu aksi untuk menjahili lawan.", shopLink: "https://www.tokopedia.com/search?q=exploding+kittens" },
  { id: 3, title: "Azul", players: "2-4", age: "8+", type: "Puzzle", icon: "🧩", intro: "Menyusun ubin mosaik yang indah untuk istana Raja Portugal.", background: "Raja Manuel I terpana oleh keindahan ubin Alhambra dan memerintahkanmu menghias istananya.", longGuide: "1. Ambil ubin sewarna dari pabrik.\n2. Susun di papan pemain.\n3. Pindahkan ubin ke dinding istana untuk poin.\n4. Hindari sisa ubin yang jatuh karena akan mengurangi poin.", shopLink: "https://www.tokopedia.com/search?q=azul+board+game" },
  { id: 4, title: "Dixit", players: "3-6", age: "8+", type: "Party", icon: "✨", intro: "Game imajinasi dengan kartu bergambar surealis yang sangat cantik.", background: "Masuklah ke dunia mimpi di mana setiap gambar menceritakan ribuan kata rahasia.", longGuide: "1. Narator memberikan kata kunci untuk kartunya.\n2. Pemain lain memilih kartu yang mirip.\n3. Semua menebak kartu milik narator.\n4. Poin didapat jika tebakan benar.", shopLink: "https://www.tokopedia.com/search?q=dixit+board+game" },
  { id: 5, title: "Splendor", players: "2-4", age: "10+", type: "Strategy", icon: "💎", intro: "Menjadi pedagang permata kaya di masa Renaissance.", background: "Gunakan kekayaanmu untuk mengakuisisi tambang permata, metode transportasi, dan pengrajin handal.", longGuide: "1. Ambil token permata.\n2. Beli kartu perkembangan.\n3. Kumpulkan bonus permata untuk membeli kartu mahal.\n4. Tarik perhatian bangsawan untuk poin ekstra.", shopLink: "https://www.tokopedia.com/search?q=splendor+board+game" },
  { id: 6, title: "Ticket to Ride", players: "2-5", age: "8+", type: "Adventure", icon: "🚂", intro: "Petualangan kereta api lintas negara yang seru.", background: "Siapa yang bisa mengunjungi kota terbanyak di Amerika Utara hanya dalam 7 hari?", longGuide: "1. Kumpulkan kartu kereta warna-warni.\n2. Klaim rute antar kota.\n3. Selesaikan misi tiket perjalanan.\n4. Bangun rute terpanjang.", shopLink: "https://www.tokopedia.com/search?q=ticket+to+ride+board+game" },
  { id: 7, title: "Sushi Go!", players: "2-5", age: "8+", type: "Card Game", icon: "🍣", intro: "Game kartu cepat memilih menu sushi terbaik.", background: "Makan di restoran sushi putar dan ambil kombinasi hidangan paling lezat.", longGuide: "1. Pilih satu kartu dari tangan, oper sisanya ke lawan.\n2. Kumpulkan set sushi (Sashimi, Tempura, dll).\n3. Gunakan wasabi untuk melipatgandakan poin nigiri.\n4. Sisakan ruang untuk puding di akhir game.", shopLink: "https://www.tokopedia.com/search?q=sushi+go+board+game" },
  { id: 8, title: "Pandemic", players: "2-4", age: "8+", type: "Cooperative", icon: "🦠", intro: "Bekerjasama menyelamatkan dunia dari wabah penyakit.", background: "Empat penyakit mematikan menyebar. Tim ahli harus menemukan obatnya sebelum terlambat.", longGuide: "1. Berbagi peran khusus (Medic, Scientist, dll).\n2. Obati kota-kota yang terinfeksi.\n3. Kumpulkan kartu warna untuk riset obat.\n4. Menang bersama jika semua obat ditemukan.", shopLink: "https://www.tokopedia.com/search?q=pandemic+board+game" },
  { id: 9, title: "Codenames", players: "2-8", age: "14+", type: "Party", icon: "🕵️", intro: "Menebak agen rahasia melalui kata sandi unik.", background: "Dua mata-mata saingan tahu identitas agen mereka. Bisakah tim menebaknya lebih cepat?", longGuide: "1. Spymaster memberikan satu kata kunci dan satu angka.\n2. Tim menebak kata di meja yang berhubungan.\n3. Hindari kartu musuh dan kartu pembunuh.\n4. Temukan semua agen timmu terlebih dahulu.", shopLink: "https://www.tokopedia.com/search?q=codenames+board+game" },
  { id: 10, title: "7 Wonders", players: "3-7", age: "10+", type: "Strategy", icon: "🏛️", intro: "Membangun salah satu dari tujuh keajaiban dunia kuno.", background: "Pimpin kota kuno, kembangkan militer, ilmu pengetahuan, dan perdagangan.", longGuide: "1. Game berlangsung dalam 3 zaman.\n2. Pilih kartu bangunan lalu oper sisanya.\n3. Bangun sumber daya untuk mendirikan keajaiban.\n4. Hitung poin dari militer, sains, dan budaya.", shopLink: "https://www.tokopedia.com/search?q=7+wonders+board+game" },
  { id: 11, title: "Uno", players: "2-10", age: "7+", type: "Card Game", icon: "🃏", intro: "Game kartu klasik yang penuh dengan aksi balas dendam.", background: "Habiskan kartumu sebelum orang lain melakukannya, tapi jangan lupa berteriak UNO!", longGuide: "1. Samakan warna atau angka kartu.\n2. Gunakan kartu Draw 4 atau Skip untuk menghambat lawan.\n3. Teriak 'UNO' saat sisa 1 kartu.\n4. Pemain yang habis kartunya pertama menang.", shopLink: "https://www.tokopedia.com/search?q=uno+card+game" },
  { id: 12, title: "Saboteur", players: "3-10", age: "8+", type: "Party", icon: "⛏️", intro: "Menjadi kurcaci penambang emas atau menjadi pengkhianat.", background: "Para kurcaci menggali terowongan mencari emas, tapi ada penyabot di antara mereka!", longGuide: "1. Bangun jalan menuju harta karun.\n2. Saboteur bertugas menghalangi jalan diam-diam.\n3. Gunakan kartu aksi untuk merusak peralatan lawan.\n4. Jika emas ditemukan, penambang menang.", shopLink: "https://www.tokopedia.com/search?q=saboteur+board+game" },
  { id: 13, title: "Carcassonne", players: "2-5", age: "7+", type: "Strategy", icon: "🏰", intro: "Membangun lanskap abad pertengahan dengan ubin.", background: "Kembangkan wilayah di sekitar benteng Carcassonne dengan jalan, biara, dan ladang.", longGuide: "1. Ambil dan letakkan ubin lanskap.\n2. Letakkan pion (Meeple) sebagai ksatria atau petani.\n3. Selesaikan konstruksi kota atau jalan untuk poin.\n4. Skor dihitung saat game berakhir.", shopLink: "https://www.tokopedia.com/search?q=carcassonne+board+game" },
  { id: 14, title: "Rhino Hero", players: "2-5", age: "5+", type: "Action", icon: "🦏", intro: "Membangun gedung tinggi dari kartu untuk pahlawan badak.", background: "Rhino Hero ingin memanjat gedung tinggi. Bantu dia membangun tanpa merobohkannya.", longGuide: "1. Susun dinding kartu sesuai pola di lantai.\n2. Letakkan kartu atap di atasnya.\n3. Pindahkan figur badak ke lantai yang baru.\n4. Jangan sampai gedung runtuh di giliranmu!", shopLink: "https://www.tokopedia.com/search?q=rhino+hero+board+game" },
  { id: 15, title: "Monopoly", players: "2-6", age: "8+", type: "Family", icon: "🏠", intro: "Game jual beli properti paling ikonik di dunia.", background: "Kuasai semua tanah, bangun hotel, dan buat lawanmu bangkrut!", longGuide: "1. Lempar dadu dan kelilingi papan.\n2. Beli tanah yang kamu hinggapi.\n3. Tarik sewa dari pemain lain.\n4. Hati-hati jangan sampai masuk penjara.", shopLink: "https://www.tokopedia.com/search?q=monopoly+board+game" }
];

function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const [comments, setComments] = useState([
    { id: 1, userName: "Keonho", text: "Catan seru banget buat malam minggu!" },
    { id: 2, userName: "Martin", text: "Ada yang mau main Uno bareng?" }
  ]);
  const [inputName, setInputName] = useState('');
  const [inputText, setInputText] = useState('');
  const [editTarget, setEditTarget] = useState(null);

  const displayedGames = showAll ? GAME_DATA : GAME_DATA.slice(0, 6);

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!inputName || !inputText) return;
    setComments([...comments, { id: Date.now(), userName: inputName, text: inputText }]);
    setInputName(''); setInputText('');
  };

  const handleUpdateComment = (e) => {
    e.preventDefault();
    setComments(comments.map(c => c.id === editTarget.id ? editTarget : c));
    setEditTarget(null);
  };

  const handleDeleteComment = (id) => {
    if (window.confirm("Yakin ingin menghapus komentar ini?")) {
      setComments(comments.filter(c => c.id !== id));
    }
  };

  return (
    <div className="app-container">
      <div className="blob-1"></div>
      <div className="blob-2"></div>

      <header className="header">
        <h1>Board Game Fun!</h1>
        <p>Temukan Koleksi Permainan Seru Untuk Akhir Pekanmu</p>
      </header>

      <main className="game-grid">
        {displayedGames.map(game => (
          <div key={game.id} className="game-card">
            <div className="age-tag">Age {game.age}</div>
            <div className="game-icon">{game.icon}</div>
            <div className="game-info">
              <h3>{game.title}</h3>
              <span className="badge">{game.type}</span>
              <p className="player-count">👥 {game.players} Pemain</p>
            </div>
            {}
            <button 
              className="btn-detail" 
              onClick={(e) => {
                e.stopPropagation(); 
                setSelectedGame(game);
              }}
            >
              Lihat Panduan
            </button>
          </div>
        ))}
      </main>

      <div className="load-more-container">
        <button className="load-more-btn" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Tampilkan Sedikit ↑" : "Lihat Selengkapnya ↓"}
        </button>
      </div>

      {}
      <section className="comment-section">
        <h2>Kirim Komentar</h2>
        <form className="comment-form" onSubmit={handleSubmitComment}>
          <input type="text" placeholder="Nama kamu..." value={inputName} onChange={(e) => setInputName(e.target.value)} required />
          <textarea placeholder="Tulis pendapatmu..." value={inputText} onChange={(e) => setInputText(e.target.value)} required />
          <button type="submit" className="btn-submit">Kirim Sekarang</button>
        </form>

        <div className="comment-list">
          {comments.map(c => (
            <CommentItem key={c.id} comment={c} onDelete={handleDeleteComment} onEdit={(data) => setEditTarget(data)} />
          ))}
        </div>
      </section>

      {}
      {editTarget && (
        <div className="modal-overlay">
          <div className="modal-content edit-popup">
            <h3>Edit Komentarmu</h3>
            <form onSubmit={handleUpdateComment}>
              <input type="text" className="edit-input" value={editTarget.userName} onChange={(e) => setEditTarget({...editTarget, userName: e.target.value})} />
              <textarea className="edit-textarea" value={editTarget.text} onChange={(e) => setEditTarget({...editTarget, text: e.target.value})} />
              <div className="edit-actions">
                <button type="button" className="btn-cancel" onClick={() => setEditTarget(null)}>Kembali</button>
                <button type="submit" className="btn-save">Simpan Perubahan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {}
      {selectedGame && (
        <div className="modal-overlay" onClick={() => setSelectedGame(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedGame(null)}>&times;</button>
            <div className="modal-scroll-area">
              <div className="modal-header">
                <span className="modal-icon">{selectedGame.icon}</span>
                <h2>{selectedGame.title}</h2>
                <span className="age-info-large">Rekomendasi Usia: {selectedGame.age}</span>
              </div>
              <section className="modal-section">
                <h4>🌟 Pengenalan</h4>
                <p>{selectedGame.intro}</p>
              </section>
              <section className="modal-section color-bg">
                <h4>Latar Belakang</h4>
                <p>{selectedGame.background}</p>
              </section>
              <section className="modal-section">
                <h4>Panduan Lengkap</h4>
                <p className="long-guide">{selectedGame.longGuide}</p>
              </section>
            </div>
            <div className="action-area">
              <a href={selectedGame.shopLink} target="_blank" rel="noreferrer" className="shop-button">Beli Game Ini</a>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <p>Dibuat dengan ❤️ untuk pecinta Board Game | 2026</p>
      </footer>
    </div>
  );
}

export default App;