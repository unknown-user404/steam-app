import Image from 'next/image'

export default function Footer(props: any) {
  const test ="tesutodayon"
  return (
  <footer >
  <p>Footerで遊んでみるよん、→はプロップスだよん　{props.description}</p>
  </footer>
  )
}
