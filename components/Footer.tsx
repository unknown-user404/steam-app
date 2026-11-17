import Image from 'next/image'

export default function Footer(props: any) {
  const test ="tesutodayon"+props.description
  return (
  <footer >
  <p>Footerで遊んでみるよん、→はプロップスだよん　{test}</p>
  </footer>
  )
}
