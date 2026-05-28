return (
  <div
    style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 20,
    }}
  >
    <button
      onClick={sendPickup}
      style={{
        padding: 40,
        fontSize: 28,
        backgroundColor: 'green',
        color: 'white',
        borderRadius: 20,
      }}
    >
      {loading ? 'Enviant...' : 'DEMANAR RECOLLIDA'}
    </button>

    <a href="/dashboard">Anar al dashboard 🚛</a>
  </div>
)