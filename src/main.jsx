import { StrictMode, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import voxelDesignerCyberpunk from './assets/voxel-designer-cyberpunk.avif'
import heroCyberpunk from './assets/hero-cyberpunk.avif'
import joyRobot from './assets/joy-robot.avif'
import joyRobotCyberpunk from './assets/joy-robot-cyberpunk.avif'
import greenSmileRobot from './assets/green-smile-robot.avif'
import ecommerceHoodieCover from './assets/project-ecommerce-hoodie.avif'
import brandEyewearCover from './assets/project-brand-eyewear.avif'
import campaignFashionCover from './assets/project-campaign-fashion.avif'
import photographyStreetCover from './assets/project-photography-street.avif'
import photoStreetFashion from './assets/photography/street-fashion-hd.avif'
import photoCrosswalkLight from './assets/photography/crosswalk-light.avif'
import photoCrosswalkCrowd from './assets/photography/crosswalk-crowd.avif'
import photoSkateMinimal from './assets/photography/skate-minimal.avif'
import photoSkateColor from './assets/photography/skate-color.avif'
import photoSkateMotionBw from './assets/photography/skate-motion-bw.avif'
import photoSkateFisheye from './assets/photography/skate-fisheye.avif'
import photoProductLamer from './assets/photography/product-lamer.avif'
import photoProductCream from './assets/photography/product-cream.avif'
import photoProductStairs from './assets/photography/product-stairs.avif'
import photoProductSpeaker from './assets/photography/product-speaker.avif'
import photoSkateFisheyeDetail from './assets/photography/skate-fisheye-detail.avif'
import photoProductBlue from './assets/photography/product-blue.avif'
import photoProductChromeHand from './assets/photography/product-chrome-hand.avif'
import ecommerceGreenTea from './assets/ecommerce-details/green-tea-skincare.avif'
import ecommerceBcaa from './assets/ecommerce-details/bcaa-listing.avif'
import ecommerceAlphaGpc from './assets/ecommerce-details/alpha-gpc-listing.avif'
import ecommerceOrangeBeauty from './assets/ecommerce-details/amazon-orange-beauty.avif'
import ecommerceBlueHydration from './assets/ecommerce-details/blue-hydration.avif'
import ecommercePurpleHaircare from './assets/ecommerce-details/purple-haircare.avif'
import ecommerceMistyWipes from './assets/ecommerce-details/misty-wipes.avif'
import ecommercePowerBank from './assets/ecommerce-details/power-bank.avif'
import ecommerceAvocadoSerum from './assets/ecommerce-details/avocado-serum.avif'
import ecommerceSportsShirt from './assets/ecommerce-details/sports-shirt.avif'
import ecommercePremiumSkincare from './assets/ecommerce-details/premium-skincare.avif'
import ecommerceOppoWatch from './assets/ecommerce-details/oppo-watch.avif'
import brandChaseaSystem from './assets/brand-details/chasea-brand-system.avif'
import brandBleuIdentity from './assets/brand-details/bleu-cafe-identity.avif'
import brandBirdyMascot from './assets/brand-details/birdy-coffee-mascot.avif'
import brandMidoriMatcha from './assets/brand-details/midori-matcha-identity.avif'
import brandExperimentalMarks from './assets/brand-details/experimental-logo-collection.avif'
import brandColorMarks from './assets/brand-details/color-logo-collection.avif'
import campaignTokyo from './assets/campaign-details/tokyo-collage.avif'
import campaignDjEvent from './assets/campaign-details/dj-event-poster.avif'
import campaignImBack from './assets/campaign-details/im-back-poster.avif'
import campaignCarrot from './assets/campaign-details/carrot-organic-poster.avif'
import campaignLettuce from './assets/campaign-details/lettuce-organic-poster.avif'
import campaignGreenProduce from './assets/campaign-details/green-produce-poster.avif'
import campaignHoldVision from './assets/campaign-details/hold-vision-editorial.avif'
import campaignFocus from './assets/campaign-details/focus-editorial.avif'
import campaignBlur from './assets/campaign-details/blur-campaign.avif'
import campaignMonday from './assets/campaign-details/monday-poster.avif'
import campaignGrowBrand from './assets/campaign-details/grow-brand-poster.avif'
import campaignMarch from './assets/campaign-details/march-social-campaign.avif'
import campaignCreateInspire from './assets/campaign-details/create-inspire-poster.avif'
import campaignSocialPro from './assets/campaign-details/socialpro-poster.avif'
import SpecularButton from './components/SpecularButton'
import BorderGlow from './components/BorderGlow'
import Galaxy from './components/Galaxy'
import './styles.css'

const navigationEntry = performance.getEntriesByType('navigation')[0]
const pageWasReloaded = navigationEntry?.type === 'reload' || performance.navigation?.type === 1
const returnToWorkRequested = !pageWasReloaded && new URLSearchParams(window.location.search).get('return') === 'work'
const galaxyFocal = [0.56, 0.48]
const galaxyRotation = [0.97, 0.14]

if (pageWasReloaded) {
  window.history.scrollRestoration = 'manual'
  window.history.replaceState({}, '', '/#top')
} else if (returnToWorkRequested) {
  window.history.scrollRestoration = 'manual'
  window.history.replaceState({}, '', '/')
}

const projects = [
  { number: '01', slug: 'ecommerce', title: 'E-commerce Visual System', type: '电商视觉 / 详情页', className: 'project-amber', image: ecommerceHoodieCover, text: '在多平台规则与转化目标之间，建立统一、有效的商品视觉语言。' },
  { number: '02', slug: 'brand', title: 'Intelligent Brand Language', type: '品牌设计 / AI 视觉', className: 'project-cobalt', image: brandEyewearCover, text: '以技术感为底色，为智能硬件打造有辨识度的品牌叙事。' },
  { number: '03', slug: 'campaign', title: 'Campaign, Beyond Format', type: '活动专题 / 平面设计', className: 'project-silver', image: campaignFashionCover, text: '让屏幕内外的传播物料，拥有一致而有温度的表达。' },
  { number: '04', slug: 'photography', title: 'Urban Pulse, Unscripted', type: '街头摄影 / 视觉叙事', className: 'project-noir', image: photographyStreetCover, text: '以低机位、光影与决定性瞬间，捕捉城市秩序之外的速度、张力与人群节奏。' },
]

const advantages = [
  ['01', '视觉构建', '从主视觉到延展物料，建立完整、统一的视觉秩序。'],
  ['02', '商业审美', '兼顾品牌表达与电商转化，用设计解决实际问题。'],
  ['03', 'AI 创作', '熟练运用 AI 设计工具，快速探索创意方向与画面表现。'],
  ['04', '协作落地', '理解项目流程，能独立推进并高质量交付设计成果。'],
]

const detailGlowThemes = {
  ecommerce: { glowColor: '158 58 52', colors: ['#123d35', '#2b8b70', '#a8c8bd'] },
  brand: { glowColor: '8 66 55', colors: ['#3f1116', '#a5362a', '#d2a095'] },
  campaign: { glowColor: '344 55 52', colors: ['#35101d', '#79233c', '#c27b8f'] },
  photography: { glowColor: '347 52 50', colors: ['#1c1719', '#7f293c', '#b8afb1'] },
}

const photographyGallery = [
  [
    { src: photoStreetFashion, alt: '低机位城市街拍与步行人物' },
    { src: photoCrosswalkLight, alt: '夕阳照亮的城市斑马线' },
  ],
  [
    { src: photoSkateMinimal, alt: '蓝天下腾空的滑板运动员' },
    { src: photoSkateColor, alt: '橙蓝空间中的滑板动作' },
    { src: photoSkateFisheye, alt: '鱼眼镜头下越过坡道的滑板运动员' },
  ],
  [
    { src: photoCrosswalkCrowd, alt: '斑马线上流动的人群' },
    { src: photoSkateMotionBw, alt: '黑白动态滑板街拍' },
  ],
  [
    { src: photoProductLamer, alt: '冰面上的绿色护肤产品特写' },
    { src: photoProductCream, alt: '银色展台上的乳白色护肤产品' },
  ],
  [
    { src: photoProductStairs, alt: '白色阶梯上的极简产品陈列' },
    { src: photoProductSpeaker, alt: '长影中的极简智能音箱' },
    { src: photoProductBlue, alt: '蓝色香氛产品静物摄影' },
  ],
  [
    { src: photoProductChromeHand, alt: '手持镜面金属物件的材质特写' },
    { src: photoSkateFisheyeDetail, alt: '鱼眼镜头下的滑板动作细节' },
  ],
]

const ecommerceGallery = [
  [
    { src: ecommerceOrangeBeauty, alt: 'Orange beauty Amazon listing design' },
    { src: ecommercePremiumSkincare, alt: 'Premium skincare product detail design' },
  ],
  [
    { src: ecommercePurpleHaircare, alt: 'Purple haircare product detail page' },
    { src: ecommerceBlueHydration, alt: 'Blue hydration skincare detail page' },
  ],
  [
    { src: ecommerceGreenTea, alt: 'Green tea skincare listing system' },
    { src: ecommerceAvocadoSerum, alt: 'Avocado serum product detail page' },
  ],
  [
    { src: ecommerceBcaa, alt: 'BCAA nutrition listing design' },
    { src: ecommerceAlphaGpc, alt: 'Alpha GPC supplement listing design' },
  ],
  [
    { src: ecommercePowerBank, alt: 'Portable power bank detail page' },
    { src: ecommerceOppoWatch, alt: 'Smart watch product detail design' },
  ],
  [
    { src: ecommerceSportsShirt, alt: 'Sports shirt ecommerce detail page' },
    { src: ecommerceMistyWipes, alt: 'Wet wipes ecommerce detail page' },
  ],
]

const brandGallery = [
  [{ src: brandChaseaSystem, alt: '赶海茶汐茶饮品牌视觉识别系统' }],
  [{ src: brandBleuIdentity, alt: 'Bleu cafe blue and cream brand identity system' }],
  [{ src: brandBirdyMascot, alt: 'Birdy neighbourhood coffee mascot and packaging system' }],
  [{ src: brandMidoriMatcha, alt: 'Midori Japanese matcha visual identity system' }],
  [{ src: brandExperimentalMarks, alt: 'Experimental typographic logo mark collection' }],
  [{ src: brandColorMarks, alt: 'Colorful illustrative logo identity collection' }],
]

const campaignGallery = [
  [
    { src: campaignTokyo, alt: 'Tokyo street culture collage poster' },
    { src: campaignDjEvent, alt: 'Red and white DJ event poster' },
    { src: campaignImBack, alt: 'Expressive blue sky editorial poster' },
  ],
  [
    { src: campaignCarrot, alt: 'Orange organic carrot graphic poster' },
    { src: campaignLettuce, alt: 'Green organic lettuce graphic poster' },
    { src: campaignGreenProduce, alt: 'Surreal green produce composition poster' },
  ],
  [
    { src: campaignHoldVision, alt: 'Blue typographic fashion editorial poster' },
    { src: campaignFocus, alt: 'Black white and blue fashion magazine cover' },
  ],
  [
    { src: campaignBlur, alt: 'Yellow and black motion blur campaign poster' },
    { src: campaignMonday, alt: 'Cyan and yellow Monday campaign poster' },
  ],
  [
    { src: campaignGrowBrand, alt: 'Orange and blue brand growth campaign poster' },
    { src: campaignMarch, alt: 'Orange social media March campaign poster' },
  ],
  [
    { src: campaignCreateInspire, alt: 'Orange creative studio campaign poster' },
    { src: campaignSocialPro, alt: 'Orange social media app advertising poster' },
  ],
]

function ProjectDetail({ project }) {
  const glowTheme = detailGlowThemes[project.slug]
  const imageGallery = project.slug === 'photography'
    ? photographyGallery
    : project.slug === 'ecommerce'
      ? ecommerceGallery
      : project.slug === 'brand'
        ? brandGallery
        : project.slug === 'campaign'
          ? campaignGallery
          : null

  return <main className={`project-detail-page detail-theme-${project.slug}`}>
    <header className="detail-nav wrap">
      <a className="detail-brand" href="./#top">LIUWEIJIAN<sup>®</sup></a>
      <span>{project.number} / SELECTED WORK</span>
      <a className="detail-back" href="/?return=work">返回项目列表 ←</a>
    </header>
    <section className="detail-hero wrap">
      <p className="detail-kicker">{project.type}</p>
      <h1>{project.title}</h1>
      <div className="detail-summary"><p>{project.text}</p><span>2022 — 2026<br />VISUAL DIRECTION</span></div>
    </section>
    <section className="detail-gallery wrap" aria-label={`${project.title} 项目图片占位区`}>
      {Array.from({ length: 6 }, (_, index) => <BorderGlow
        className={`detail-glow-frame placeholder-${index + 1}${imageGallery ? ` ${project.slug}-frame` : ''}`}
        edgeSensitivity={22}
        glowColor={glowTheme.glowColor}
        backgroundColor="#121214"
        borderRadius={26}
        glowRadius={30}
        glowIntensity={0.72}
        coneSpread={20}
        colors={glowTheme.colors}
        fillOpacity={0}
        key={index}
      >
        {imageGallery ? <div className={`${project.slug}-collage ${project.slug}-collage-${index + 1}`}>
          {imageGallery[index].map((photo, photoIndex) => <figure className={`photography-shot shot-${photoIndex + 1}`} key={photo.src}>
            <img
              src={photo.src}
              alt={photo.alt}
              loading={index > 0 ? 'lazy' : 'eager'}
              decoding="async"
              fetchPriority={index === 0 && photoIndex === 0 ? 'high' : 'auto'}
            />
          </figure>)}
          <span className="photography-frame-index">{String(index + 1).padStart(2, '0')}</span>
        </div> : <div className="detail-placeholder" role="img" aria-label={`项目占位图 ${index + 1}`}>
          <span>{String(index + 1).padStart(2, '0')}</span><b>PROJECT IMAGE</b><small>PLACEHOLDER / {project.slug.toUpperCase()}</small>
        </div>}
      </BorderGlow>)}
    </section>
    <footer className="detail-footer wrap"><span>© 2026 LIU WEIJIAN</span><a href="mailto:hello@liuweijian.design">HELLO@LIUWEIJIAN.DESIGN ↗</a></footer>
  </main>
}

function App() {
  const appRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [cyberpunkReady, setCyberpunkReady] = useState(false)
  const heroArtRef = useRef(null)
  const pixelMaskRef = useRef(null)
  const maskFrameRef = useRef(0)
  const lastMaskPaintRef = useRef(0)
  const lastMaskCellRef = useRef('')
  const pointerRef = useRef({ x: 0, y: 0 })
  const selectedProject = projects.find((project) => project.slug === new URLSearchParams(window.location.search).get('project'))

  useEffect(() => {
    if (selectedProject) return undefined
    const revealUpgrade = () => setCyberpunkReady(true)
    const idleId = window.requestIdleCallback
      ? window.requestIdleCallback(revealUpgrade, { timeout: 4500 })
      : window.setTimeout(revealUpgrade, 3500)

    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idleId)
      else window.clearTimeout(idleId)
    }
  }, [selectedProject])

  useLayoutEffect(() => {
    if (selectedProject) return undefined
    gsap.registerPlugin(ScrollTrigger)
    ScrollTrigger.config({ ignoreMobileResize: true })
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const scope = appRef.current

    if (pageWasReloaded) window.scrollTo({ top: 0, left: 0, behavior: 'auto' })

    if (returnToWorkRequested) {
      document.body.style.overflow = ''
      scope?.querySelector('.hero-splash')?.remove()
      const scrollToWork = () => requestAnimationFrame(() => document.querySelector('#work')?.scrollIntoView({ block: 'start' }))
      const landingTimers = [0, 280, 900].map((delay) => window.setTimeout(scrollToWork, delay))
      window.addEventListener('load', scrollToWork, { once: true })
      return () => {
        landingTimers.forEach(window.clearTimeout)
        window.removeEventListener('load', scrollToWork)
      }
    }

    if (reduceMotion) {
      scope?.querySelector('.hero-splash')?.remove()
      return undefined
    }

    document.body.style.overflow = 'hidden'
    const context = gsap.context(() => {
      const opening = gsap.timeline({
        defaults: { ease: 'power4.out' },
        onComplete: () => ScrollTrigger.refresh(),
      })

      const releaseOpening = () => {
        document.body.style.overflow = ''
        gsap.set('.hero-splash', { display: 'none' })
      }

      gsap.set('.hero-title-line > *', { yPercent: 118, scaleY: 0.55, transformOrigin: '50% 100%' })
      gsap.set('.hero-title-en span', { opacity: 0, y: 24 })
      gsap.set(['.hero-copy .eyebrow', '.hero-specular-cta', '.hero-stats'], { opacity: 0, y: 36 })
      gsap.set('.hero-robot-stage', { opacity: 0, xPercent: 16, scale: 0.9 })
      gsap.set(['.hero-logo', '.hero-nav', '.menu-trigger'], { opacity: 0, y: -24 })

      opening
        .to('.hero-splash i', {
          yPercent: (index) => index < 5 ? -110 : 110,
          duration: 0.95,
          stagger: { each: 0.035, from: 'center' },
          ease: 'expo.inOut',
        }, 0.08)
        .call(releaseOpening, [], 1.22)
        .to(['.hero-logo', '.hero-nav', '.menu-trigger'], { opacity: 1, y: 0, duration: 1.05, stagger: 0.08 }, 0.72)
        .to('.hero-copy .eyebrow', { opacity: 1, y: 0, duration: 0.9 }, 0.86)
        .to('.hero-title-line > *', { yPercent: 0, scaleY: 1, duration: 1.35, stagger: 0.11, ease: 'expo.out' }, 0.9)
        .to('.hero-title-en span', { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power4.out' }, 1.08)
        .to('.hero-robot-stage', { opacity: 1, xPercent: 0, scale: 1, duration: 1.65, ease: 'expo.out' }, 0.82)
        .to('.hero-specular-cta', { opacity: 1, y: 0, duration: 1 }, 1.25)
        .to('.hero-stats', { opacity: 1, y: 0, duration: 1.05 }, 1.38)

      gsap.utils.toArray('.motion-section').forEach((section) => {
        const title = section.querySelector('.section-motion-title')
        const label = section.querySelector('.section-label')
        if (!title) return
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: section, start: 'top 76%', once: true },
        })
        timeline
          .from(label, { opacity: 0, y: 24, duration: 0.75 })
          .from(title, {
            opacity: 0,
            xPercent: -24,
            scaleX: 0.68,
            clipPath: 'inset(0 100% 0 0)',
            transformOrigin: '0 50%',
            duration: 1.45,
            ease: 'expo.out',
          }, 0.08)
      })

      gsap.from('.about-grid > *', {
        opacity: 0,
        y: 90,
        duration: 1.25,
        stagger: 0.14,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.about-grid', start: 'top 78%', once: true },
      })
      gsap.from('.portrait', {
        clipPath: 'inset(0 0 100% 0)',
        duration: 1.4,
        ease: 'expo.inOut',
        scrollTrigger: { trigger: '.about-grid', start: 'top 80%', once: true },
      })

      gsap.from('.project', {
        opacity: 0,
        clipPath: 'inset(100% 0 0 0 round 24px)',
        duration: 1.35,
        stagger: 0.16,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.project-list', start: 'top 74%', once: true },
      })
      if (!ScrollTrigger.isTouch && window.matchMedia('(min-width: 901px) and (pointer: fine)').matches) {
        gsap.utils.toArray('.project-cover').forEach((image) => {
          gsap.fromTo(image, { '--image-y': '-4%' }, {
            '--image-y': '4%',
            ease: 'none',
            scrollTrigger: { trigger: image.closest('.project'), start: 'top bottom', end: 'bottom top', scrub: 1.2 },
          })
        })
      }

      gsap.from('.advantage-grid > *', {
        opacity: 0,
        y: 100,
        duration: 1.25,
        stagger: 0.13,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.advantage-grid', start: 'top 82%', once: true },
      })
      gsap.from('.advantage-header > *', {
        opacity: 0,
        y: 70,
        duration: 1.15,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.advantage-header', start: 'top 80%', once: true },
      })

      gsap.from('.footer-inner > *', {
        opacity: 0,
        y: 90,
        clipPath: 'inset(0 0 100% 0)',
        duration: 1.3,
        stagger: 0.13,
        ease: 'expo.out',
        scrollTrigger: { trigger: '#contact', start: 'top 72%', once: true },
      })
    }, scope)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh, { once: true })
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('load', refresh)
      context.revert()
    }
  }, [])

  const paintPixelMask = (time) => {
    maskFrameRef.current = 0
    if (time - lastMaskPaintRef.current < 32) {
      maskFrameRef.current = requestAnimationFrame(paintPixelMask)
      return
    }
    const art = heroArtRef.current
    if (!art) return
    const bounds = art.getBoundingClientRect()
    const { x, y } = pointerRef.current
    const pixel = Math.max(14, Math.min(28, Math.round(bounds.width / 56)))
    const width = Math.ceil(bounds.width / pixel) * pixel
    const height = Math.ceil(bounds.height / pixel) * pixel
    const cellKey = `${Math.round(x / pixel)}:${Math.round(y / pixel)}:${width}:${height}`
    if (cellKey === lastMaskCellRef.current) return
    lastMaskPaintRef.current = time
    lastMaskCellRef.current = cellKey
    const canvas = pixelMaskRef.current || document.createElement('canvas')
    pixelMaskRef.current = canvas
    if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height }
    const context = canvas.getContext('2d')
    context.clearRect(0, 0, width, height)
    const radius = Math.min(bounds.width, bounds.height) * 0.21
    const startX = Math.floor((x - radius) / pixel) * pixel
    const endX = Math.ceil((x + radius) / pixel) * pixel
    const startY = Math.floor((y - radius) / pixel) * pixel
    const endY = Math.ceil((y + radius) / pixel) * pixel
    context.fillStyle = '#000'
    for (let cellY = startY; cellY <= endY; cellY += pixel) {
      for (let cellX = startX; cellX <= endX; cellX += pixel) {
        const centerX = cellX + pixel / 2
        const centerY = cellY + pixel / 2
        const distance = Math.hypot(centerX - x, centerY - y)
        if (distance > radius) continue
        const noise = (Math.sin((cellX / pixel) * 12.9898 + (cellY / pixel) * 78.233) * 43758.5453) % 1
        const random = Math.abs(noise)
        const solidCore = distance < radius * 0.42
        const revealChance = Math.pow(1 - distance / radius, 1.45)
        if (solidCore || random < revealChance) context.fillRect(cellX, cellY, pixel, pixel)
      }
    }
    const warmLayer = art.querySelector('.hero-joy-robot-cyberpunk')
    const maskUrl = `url("${canvas.toDataURL('image/png')}")`
    art.style.setProperty('--pixel-mask', maskUrl)
    warmLayer?.style.setProperty('-webkit-mask-image', maskUrl)
    warmLayer?.style.setProperty('mask-image', maskUrl)
  }

  const handleHeroPointerMove = (event) => {
    const art = heroArtRef.current
    if (!art || event.pointerType === 'touch') return
    if (!cyberpunkReady) setCyberpunkReady(true)
    const bounds = art.getBoundingClientRect()
    pointerRef.current = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
    art.classList.add('is-warm')
    if (!maskFrameRef.current) maskFrameRef.current = requestAnimationFrame(paintPixelMask)
  }

  const handleHeroPointerLeave = () => {
    if (maskFrameRef.current) cancelAnimationFrame(maskFrameRef.current)
    maskFrameRef.current = 0
    lastMaskCellRef.current = ''
    heroArtRef.current?.classList.remove('is-warm')
    heroArtRef.current?.style.removeProperty('--pixel-mask')
    const warmLayer = heroArtRef.current?.querySelector('.hero-joy-robot-cyberpunk')
    warmLayer?.style.removeProperty('-webkit-mask-image')
    warmLayer?.style.removeProperty('mask-image')
  }

  if (selectedProject) return <ProjectDetail project={selectedProject} />

  return <main ref={appRef}>
    <header className="site-header">
      <a className="hero-logo" href="#top">LIUWEIJIAN<span>®</span></a><nav className="hero-nav"><a href="#work">PROJECTS</a><a href="#about">STUDIO</a><a href="#contact">CONTACT</a></nav>
      <button className={'menu-trigger ' + (menuOpen ? 'is-open' : '')} onClick={() => setMenuOpen(!menuOpen)} aria-label="切换菜单"><i /><i /></button>
      <div className={'hero-menu ' + (menuOpen ? 'is-open' : '')}>
        <a onClick={() => setMenuOpen(false)} href="#about">个人经历</a><a onClick={() => setMenuOpen(false)} href="#work">精选项目</a><a onClick={() => setMenuOpen(false)} href="#contact">联系我</a>
        <small>HELLO@LIUWEIJIAN.DESIGN</small>
      </div>
    </header>
    <section className="hero" id="top">
      <div className="hero-splash" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} />)}</div>
      <div className="hero-big-name" aria-hidden="true">VISUALS</div>
      <div className="hero-art">
        <Galaxy
          className="hero-galaxy"
          focal={galaxyFocal}
          rotation={galaxyRotation}
          starSpeed={0.28}
          density={1.35}
          hueShift={338}
          speed={0.38}
          glowIntensity={0.24}
          saturation={0.58}
          twinkleIntensity={0.28}
          rotationSpeed={0.018}
          repulsionStrength={0.75}
          transparent={false}
        />
        <div className="hero-robot-stage" ref={heroArtRef} onPointerMove={handleHeroPointerMove} onPointerLeave={handleHeroPointerLeave}>
          <img className="hero-joy-robot" src={joyRobot} alt="喜悦状态的像素西部机器人" decoding="async" fetchPriority="high" />
          <img className="hero-joy-robot hero-joy-robot-cyberpunk" src={cyberpunkReady ? joyRobotCyberpunk : undefined} alt="" aria-hidden="true" decoding="async" />
        </div>
      </div>
      <div className="hero-content wrap">
        <div className="hero-copy">
          <p className="eyebrow"><i /> INDEPENDENT VISUAL DESIGN STUDIO</p>
          <h1 className="hero-title"><span className="hero-title-line"><span>刘伟键</span></span></h1>
          <p className="hero-title-en"><span>VISUAL.</span><span>DISRUPT.</span><span>CREATE.</span></p>
          <SpecularButton
            className="hero-specular-cta"
            size="lg"
            radius={31}
            tint="#ffffff"
            tintOpacity={0}
            blur={0}
            textColor="#f5f5f5"
            lineColor="#ffffff"
            baseColor="#525252"
            intensity={1}
            shineSize={10}
            shineFade={40}
            thickness={1}
            speed={0.35}
            followMouse
            proximity={250}
            autoAnimate={false}
            onClick={() => document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })}
          >
            浏览精选作品
          </SpecularButton>
          <div className="hero-stats"><b>05<small>+</small><em>YEARS EXPERIENCE</em></b><b>30<small>+</small><em>SELECTED PROJECTS</em></b><b>PS<small>/AI</small><em>CREATIVE THINKING</em></b></div>
        </div>
      </div>
    </section>

    <section className="about wrap section motion-section" id="about">
      <div className="section-label"><span>( 01 )</span><span>ABOUT ME</span></div>
      <h2 className="section-motion-title">ABOUT / PROFILE</h2>
      <div className="about-grid">
        <div className="portrait"><img className="portrait-green-robot" src={greenSmileRobot} alt="绿色笑脸像素西部机器人" loading="lazy" decoding="async" /><b>LWJ<br />DESIGN<br />STUDIO</b></div>
        <div className="about-copy">
          <p className="intro"><span>我是一名专注于</span><span><strong>视觉、品牌与 AI 创作</strong>的设计师。</span></p>
          <p className="body-copy">拥有 5 年设计经验，擅长电商视觉搭建、产品精修、详情页策划与品牌平面设计，用清晰的视觉策略连接审美与商业。</p>
        </div>
        <div className="facts">
          <div><strong>05<span>+</span></strong><small>YEARS OF EXPERIENCE</small></div>
          <div><strong>2026</strong><small>NOYI E-COMMERCE</small></div>
          <div><strong>PS<span>/AI</span></strong><small>CREATIVE TOOLKIT</small></div>
        </div>
      </div>
    </section>

    <section className="work section motion-section" id="work">
      <div className="wrap"><div className="section-label"><span>( 02 )</span><span>SELECTED WORK</span><span className="label-end">2022 — NOW</span></div><h2 className="section-motion-title">SELECTED / WORK</h2></div>
      <div className="project-list wrap">
        {projects.map((project) => <a className={'project ' + project.className} href={`?project=${project.slug}`} aria-label={`查看项目：${project.title}`} key={project.number}>
          <div className="project-art"><span className="project-number">{project.number}</span>{project.image ? <img className="project-cover" src={project.image} alt={`${project.title} 项目封面`} loading="lazy" decoding="async" /> : <><div className="art-shape" /><div className="art-word">{project.title.split(' ')[0]}</div></>}</div>
          <div className="project-info"><h2>{project.title}</h2><p className="project-desc">{project.text}</p><span className="project-link-label">{project.type}</span></div>
        </a>)}
      </div>
    </section>

    <section className="advantages wrap section motion-section">
      <div className="section-label"><span>( 03 )</span><span>WHAT I BRING</span></div>
      <h2 className="section-motion-title">CAPABILITIES</h2>
      <div className="advantage-header"><h2>设计不是装饰，<br />是让<strong>感受</strong>发生。</h2><p>我持续关注视觉趋势、商业语境与新工具，保持对新鲜事物的敏锐感知。</p></div>
      <div className="advantage-grid">{advantages.map(([number, title, desc]) => (
        <SpecularButton
          as="article"
          className="advantage-specular-card"
          size="sm"
          radius={18}
          tint="#ffffff"
          tintOpacity={0.015}
          blur={0}
          textColor="#e9e4df"
          lineColor="#ffffff"
          baseColor="#414141"
          intensity={0.9}
          shineSize={10}
          shineFade={40}
          thickness={1}
          followMouse
          proximity={230}
          autoAnimate={false}
          key={number}
        >
          <span>{number}</span><h3>{title}</h3><p>{desc}</p><i>✦</i>
        </SpecularButton>
      ))}</div>
    </section>

    <footer id="contact">
      <div className="wrap footer-inner"><p className="eyebrow"><i /> AVAILABLE FOR SELECTED PROJECTS</p><h2>LET'S MAKE<br />SOMETHING <em>REAL.</em></h2><div className="footer-meta"><span>© 2026 LIU WEIJIAN</span><span>DONGGUAN, CHINA</span><a className="footer-phone" href="tel:+8618566808605">185 6680 8605</a><a href="#top">BACK TO TOP ↑</a></div></div>
    </footer>
  </main>
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
