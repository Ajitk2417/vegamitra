
import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const alt = 'Vegamitra Technologies'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default async function Image() {
  const logo = await readFile(
    join(process.cwd(), 'public/images/vegamitra-logo.png')
  )

  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#142331',
          color: '#C3D0DC',
        }}
      >
        <img
          src={logoSrc}
          width={360}
          height={269}
          alt="Vegamitra Eagle"
        />

        <div
          style={{
            display: 'flex',
            fontSize: 66,
            fontWeight: 700,
            letterSpacing: 8,
          }}
        >
          VEGAMITRA
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 24,
            letterSpacing: 12,
            color: '#38D9F5',
          }}
        >
          TECHNOLOGIES
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 29,
            marginTop: 35,
            color: '#FFFFFF',
          }}
        >
          Technology that moves your business forward.
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 19,
            marginTop: 24,
            color: '#38D9F5',
          }}
        >
          IT SERVICES • CYBERSECURITY • CLOUD • AI
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 18,
            marginTop: 24,
          }}
        >
          vegamitra.com
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
