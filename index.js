import { useEffect, useState } from 'react'

const WHATSAPP_NUMBER = '5571989535889' // sem + para link wa.me

export default function Home() {
  const [nome, setNome] = useState('')
  const [acompanhantes, setAcompanhantes] = useState('')

  useEffect(() => {
    // Tocar música se existir public/fifa-theme.mp3
    try {
      const audio = new Audio('/fifa-theme.mp3')
      audio.loop = true
      audio.volume = 0.4
      audio.play().catch(()=>{})
      window.__daniloAudio = audio
    } catch(e) {}
    return () => {
      if (window.__daniloAudio) window.__daniloAudio.pause()
    }
  }, [])

  const enviarWhatsApp = () => {
    const mensagem = `Olá! Confirmo presença no aniversário do Danilo!%0A%0A👤 Nome: ${encodeURIComponent(nome)}%0A👥 Acompanhantes: ${encodeURIComponent(acompanhantes)}`
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensagem}`
    window.open(url, '_blank')
  }

  return (
    <div style={{minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:24, background: 'linear-gradient(#f7f7f7,#ffffff)'}}>
      <div style={{maxWidth:980, width:'100%'}}>
        <h1 style={{fontSize:36, color:'#00529f', textAlign:'center'}}>⚽ Aniversário do Danilo ⚡</h1>
        <p style={{textAlign:'center'}}>Venha celebrar os 7 anos do craque inspirado em Cristiano Ronaldo!</p>
        <div className="card" style={{marginTop:18}}>
          <h2 style={{color:'#00529f'}}>Detalhes do Evento</h2>
          <p>📅 <strong>Data:</strong> 08 de Novembro de 2025</p>
          <p>🕖 <strong>Horário:</strong> A partir das 19h</p>
          <p>📍 <strong>Local:</strong> Minha casa - Rua Otila Pinheiro de Souza, 236, CAJI - Lauro de Freitas - 42711-700</p>
          <p style={{marginTop:8}}>Confirme sua presença até <strong>01 de Novembro de 2025</strong></p>

          <div style={{marginTop:12}}>
            <input placeholder='Seu nome' value={nome} onChange={e=>setNome(e.target.value)} style={{padding:10, width:'100%', marginBottom:8, borderRadius:8, border:'1px solid #ddd'}} />
            <input placeholder='Número de acompanhantes' value={acompanhantes} onChange={e=>setAcompanhantes(e.target.value)} style={{padding:10, width:'100%', marginBottom:8, borderRadius:8, border:'1px solid #ddd'}} />
            <button className='btn' onClick={enviarWhatsApp}>Enviar Confirmação via WhatsApp</button>
          </div>
        </div>

        <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12, marginTop:20}}>
          <img src='/images/danilo1.jpg' alt='danilo1' className='rounded' />
          <img src='/images/danilo2.jpg' alt='danilo2' className='rounded' />
          <img src='/images/danilo3.jpg' alt='danilo3' className='rounded' />
        </div>

        <footer style={{textAlign:'center', marginTop:28, color:'#666'}}>© 2025 - Festa do Danilo | Inspirado em Cristiano Ronaldo ⚽</footer>
      </div>

      <a className='whatsapp-float' href={`https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Quero saber mais sobre a festa do Danilo!`} target='_blank' rel='noreferrer'>
        <svg width='26' height='26' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
          <path d='M20.52 3.48C18.18 1.14 15.07 0 11.99 0 5.38 0 .01 5.38.01 12c0 2.12.56 4.19 1.62 6.01L0 24l6.2-1.58c1.71.94 3.66 1.44 5.79 1.44 6.62 0 12-5.38 12-12 0-3.07-1.14-6.18-3.48-8.38z' fill='white'/>
        </svg>
      </a>
    </div>
  )
}
