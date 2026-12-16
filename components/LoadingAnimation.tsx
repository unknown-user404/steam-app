'use client';

import styles from './LoadingAnimation.module.css';

interface LoadingAnimationProps {
  stage: 'steam' | 'gemini' | null;
}

const LoadingAnimation = ({ stage }: LoadingAnimationProps) => {
  // ajax.tsx から届く stage は Steam の取得中なら 'steam'、診断中なら 'gemini'。
  // どちらも待っていないときは null なので、何も表示しない。
  if (!stage) return null;

  const isSteam = stage === 'steam';

  return (
    <div
      className={`${styles.backdrop} fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-5 backdrop-blur-md`}
      role="status"
      aria-live="polite"
      aria-label={isSteam ? 'Steam APIからゲーム情報を取得中' : 'Geminiでゲーム傾向を診断中'}
    >
      <div className={`${styles.panel} relative w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-slate-900/95 px-8 py-9 text-center text-white shadow-2xl`}>
        <div className={`${styles.orbit} mx-auto mb-7`}>
          <div className={`${styles.ring} ${styles.ringOuter}`} />
          <div className={`${styles.ring} ${styles.ringInner}`} />
          <div className={styles.core}>
            <span />
          </div>
        </div>

        <p className="mb-2 text-xs font-bold tracking-[0.24em] text-cyan-300">
          {isSteam ? 'STEAM DATA' : 'AI ANALYSIS'}
        </p>
        <h2 className="text-xl font-bold sm:text-2xl">
          {isSteam ? 'ゲーム情報を取得しています' : 'ゲーム傾向を診断しています'}
        </h2>
        <p className="mt-3 min-h-12 text-sm leading-6 text-slate-300">
          {isSteam
            ? '所持しているゲームとプレイ時間を確認中です'
            : 'プレイ傾向とおすすめの遊び方をまとめています'}
        </p>

        <div className="mx-auto mt-5 flex items-center justify-center gap-2" aria-hidden="true">
          <span className={`${styles.dot} ${isSteam ? styles.dotActive : ''}`} />
          <span className={`${styles.line} ${isSteam ? styles.lineActive : ''}`} />
          <span className={`${styles.dot} ${!isSteam ? styles.dotActive : ''}`} />
        </div>

        <div className={styles.shimmer} />
      </div>
    </div>
  );
};

export default LoadingAnimation;
