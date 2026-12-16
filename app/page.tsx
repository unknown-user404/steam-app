'use client';

// 'use client' は、このファイルからクライアントコンポーネントが始まる印。
// 初回の HTML はサーバー側で作り、ブラウザで JavaScript が動くと入力やクリックに反応できる。
import Image from 'next/image'
import Footer from '../components/Footer.tsx'
import Main from '../components/Main.tsx'
import AjaxTest from '../components/ajax.tsx'
import ModalExample from '../components/modal/ModalExample'

// App Router では app/page.tsx が「/」の画面になる。ここで各部品を表示する順番を決める。
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-8 overflow-x-clip px-4 py-6 sm:px-6 sm:py-10 lg:px-12">
      <header className="z-10 flex w-full max-w-5xl flex-col items-center justify-between gap-4 font-mono text-sm sm:flex-row">
        <p className="w-full border-b border-gray-300 bg-gradient-to-b from-zinc-200 p-4 text-center backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit sm:w-auto sm:rounded-xl sm:border sm:dark:bg-zinc-800/30">
          Get started by editing&nbsp;
          <code className="font-mono font-bold">app/page.tsx</code>
        </p>
        <a
          className="flex items-center gap-2"
          href="https://vercel.com?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          By{' '}
          <Image
            src="/vercel.svg"
            alt="Vercel Logo"
            className="h-6 w-auto dark:invert"
            width={100}
            height={24}
            priority
          />
        </a>
      </header>

      <section className="relative z-0 flex w-full max-w-5xl justify-center py-4 before:absolute before:h-[180px] before:w-[240px] before:-translate-x-1/2 before:rounded-full before:bg-gradient-radial before:from-white before:to-transparent before:blur-2xl before:content-[''] after:absolute after:-z-20 after:h-[140px] after:w-[180px] after:translate-x-1/3 after:bg-gradient-conic after:from-sky-200 after:via-blue-200 after:blur-2xl after:content-[''] before:dark:bg-gradient-to-br before:dark:from-transparent before:dark:to-blue-700 before:dark:opacity-10 after:dark:from-sky-900 after:dark:via-[#0141ff] after:dark:opacity-40 sm:before:h-[240px] sm:before:w-[360px] sm:after:h-[160px] sm:after:w-[220px] lg:before:h-[360px]">
        <h2 className="text-center text-2xl font-semibold sm:text-3xl">HELLO next HELLO</h2>
      </section>

      <div className="relative flex w-full max-w-5xl justify-center">
        <Image
          src="/header.jpg"
          width={500}
          height={500}
          priority
          className="h-auto w-4/5 max-w-[500px] sm:w-2/3 md:w-1/2"
          alt="Header"
        />
        <h2 className="absolute left-1/2 top-[45%] -translate-x-1/2 whitespace-nowrap bg-black/75 px-3 py-1 text-xl font-semibold text-white sm:text-2xl md:text-3xl">
          steam発見君
        </h2>
      </div>

      <div className="flex w-full max-w-5xl flex-col items-center justify-center gap-4 sm:flex-row">
        {/* 「技術内容」はこの画面内で開き、「解説資料」は public/system-guide.html を別タブで開く。 */}
        <ModalExample />
        
        <a
          className="rounded bg-slate-800 px-5 py-2 font-semibold text-white transition-colors hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          href="/system-guide.html"
          target="_blank"
        >
          解説資料
        </a>
      
      </div>

      <div className="relative w-full max-w-[1020px]">
        {/* ゲーム検索の入口は components/ajax.tsx の <form>。送信すると handleSubmit が動く。 */}
        <AjaxTest />
      </div>
      
      <Main />
      <Footer />
    </main>
  )
}
