function Footer({ authorName, siteUrl, siteLabel }) {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          Desenvolvido por <strong>{authorName}</strong>
        </p>
        <a href={siteUrl} target="_blank" rel="noopener noreferrer">
          {siteLabel}
        </a>
      </div>
    </footer>
  )
}

export default Footer
