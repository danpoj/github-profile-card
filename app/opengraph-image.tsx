import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { ImageResponse } from 'next/og'

import { BACK, FRONT } from '@/components/logo'

export const alt = 'GitHub Profile Card'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const grid = await readFile(join(process.cwd(), 'public/grid.svg'))

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0a0a0a',
          backgroundImage: `url(data:image/svg+xml;base64,${grid.toString('base64')})`,
          backgroundSize: '100px 100px',
          backgroundPosition: '50px 15px',
        }}
      >
        {/* Fade the grid out toward the edges so the mark sits in a pool of light. */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            backgroundImage:
              'radial-gradient(ellipse 60% 70% at 50% 50%, rgba(10,10,10,0) 0%, rgba(10,10,10,0.75) 55%, #0a0a0a 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 165,
            left: 450,
            width: 300,
            height: 300,
            display: 'flex',
            borderRadius: 9999,
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0) 70%)',
          }}
        />

        <svg width='160' height='160' viewBox='0 0 200 200' fill='none'>
          <path d={BACK} fill='#e5e5e5' />
          <path d={FRONT} fill='#ffffff' />
        </svg>
      </div>
    ),
    size
  )
}
