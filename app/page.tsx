export default function Home() {
  return (
    // ===== 一番外（背景）=====
    <div style={{
      maxWidth: 640,
      margin: '0 auto',
      padding: 16,
      backgroundColor: '#f4f6f8',
      minHeight: '100vh',
      fontFamily: 'system-ui, sans-serif',
      color: '#000000'
    }}>

      {/* ===== 白いカード ===== */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 20,
        boxShadow: '0 8px 24px rgba(0,0,0,0.06)'
      }}>

        {/* ===== 大きいタイトル ===== */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h1 style={{
            fontSize: 40,
            marginBottom: 8,
            color: '#1b5e20',
            fontWeight: 800,
            letterSpacing: '0.06em'
          }}>
            坪山駐車場
          </h1>

          <p style={{ color: '#555555', fontSize: 14 }}>
            個人経営・近隣歓迎・安心料金
          </p>
        </div>

        {/* ===== 大きい料金表示 ===== */}
        <div style={{
          backgroundColor: '#f1f8f4',
          borderRadius: 14,
          padding: 20,
          textAlign: 'center',
          marginBottom: 32
        }}>
          <p style={{ fontSize: 14, marginBottom: 6 }}>
            ご利用料金
          </p>
          <p style={{ fontSize: 28, fontWeight: 'bold' }}>
            1時間 <span style={{ color: '#d32f2f' }}>300円～</span>
          </p>
        </div>

        {/* ===== 料金（詳細）===== */}
        <h2 style={{
          fontSize: 18,
          fontWeight: 'bold',
          marginBottom: 12
        }}>
          料金
        </h2>

        <p style={{ fontSize: 16 }}>
          1時間ごとに <span style={{ color: '#d32f2f', fontWeight: 'bold' }}>300円</span>
        </p>

        {/* ===== 場所 ===== */}
        <h2 style={{
          fontSize: 18,
          fontWeight: 'bold',
          color: '#1b5e20',
          marginTop: 32,
          marginBottom: 8
        }}>
          場所
　　　</h2>

        <p style={{
          color: '#000000',
          fontWeight: 'bold',
          marginBottom: 12
        }}>
          結城市新福寺2-10-10
        </p>

        <iframe
          src="https://www.google.com/maps/embed?pb=!4v1767884777030!6m8!1m7!1sprnk8jo35lXquhlGlpwenw!2m2!1d36.29287960908618!2d139.8696096363567!3f49.50664323601637!4f0.5218281036834895!5f0.4000000000000002"
          width="100%"
          height="300"
          style={{
            border: 0,
            borderRadius: 12,
            marginBottom: 24
          }}
          loading="lazy"
        />

        {/* ===== お問い合わせ ===== */}
        <h2 style={{
          fontSize: 18,
          fontWeight: 'bold',
          color: '#000000',
          marginBottom: 12
        }}>
          お問い合わせ
        </h2>

        <a
          href="tel:08098650411"
          style={{
            display: 'block',
            marginTop: 12,
            padding: '14px 0',
            backgroundColor: '#2e7d32',
            color: '#ffffff',
            textAlign: 'center',
            borderRadius: 999,
            fontWeight: 'bold',
            textDecoration: 'none'
          }}
        >
           電話で問い合わせ
        </a>

      </div>
    </div>
  )
}    