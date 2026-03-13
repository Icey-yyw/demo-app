import Link from 'next/link'

export default function Home() {
  return (
    <main
      className="min-h-screen flex items-center justify-center"
      style={{ background: 'var(--color-bg-page)' }}
    >
      <div
        className="w-full max-w-sm p-8 rounded-lg"
        style={{
          background: 'var(--color-bg-container)',
          boxShadow: 'var(--shadow-md)',
          borderRadius: 'var(--radius-md)',
        }}
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <h1
            className="text-2xl font-semibold tracking-tight"
            style={{ color: 'var(--color-primary)' }}
          >
            Atria
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            广告智能管理平台
          </p>
        </div>

        {/* Login form */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-1" style={{ color: 'var(--color-text-primary)' }}>
              账号
            </label>
            <input
              type="text"
              placeholder="请输入账号"
              className="w-full px-3 text-sm outline-none transition-all"
              style={{
                height: 'var(--height-base)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-base)',
                color: 'var(--color-text-primary)',
              }}
            />
          </div>
          <div>
            <label className="block text-sm mb-1" style={{ color: 'var(--color-text-primary)' }}>
              密码
            </label>
            <input
              type="password"
              placeholder="请输入密码"
              className="w-full px-3 text-sm outline-none transition-all"
              style={{
                height: 'var(--height-base)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-base)',
                color: 'var(--color-text-primary)',
              }}
            />
          </div>
          <Link
            href="/dashboard"
            className="flex w-full items-center justify-center text-sm text-white font-normal transition-all hover:opacity-90"
            style={{
              height: 'var(--height-base)',
              background: 'var(--color-primary)',
              borderRadius: 'var(--radius-base)',
            }}
          >
            登录
          </Link>
        </div>
      </div>
    </main>
  )
}
