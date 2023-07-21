import Image from 'next/image'

export default function Footer(props: any) {
  const test ="tesutodayon"
  return (
  <footer >
  <p>Footerだよん{props.description}</p>
  </footer>
  )
}
