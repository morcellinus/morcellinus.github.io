export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        © Copyright {new Date().getFullYear()} Jinmo Lee. Design inspired by{" "}
        <a href="https://chessjeong.github.io/">Minho Jeong</a> and{" "}
        <a href="https://github.com/alshedivat/al-folio">al-folio</a>. Hosted by{" "}
        <a href="https://pages.github.com/">GitHub Pages</a>.
      </div>
    </footer>
  );
}
