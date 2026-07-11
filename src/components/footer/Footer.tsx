function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="min-h-12 flex justify-center items-center bg-slate-200 text-sm text-base-100">
      <aside>
        <p>© Copyright {currentYear} - Dukagjin Zejnaj</p>
      </aside>
    </footer>
  )
}

export default Footer;
