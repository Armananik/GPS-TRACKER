document.addEventListener('DOMContentLoaded', () => {
  // ナビゲーションバーのスクロールアニメーション効果
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 10px 20px rgba(0,0,0,0.3)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });

  // スムーススクロール補正
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // アプリUIボタンのインタラクティブ・デモ
  const mockBtn = document.querySelector('.mock-btn');
  if (mockBtn) {
    mockBtn.addEventListener('click', () => {
      alert('24時間サポートチャットへ接続します。実機またはWeb版にてアプリをご起動ください。');
    });
  }
});