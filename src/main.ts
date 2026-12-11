import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-700.css'
import '@fontsource/literata/latin-400.css'
import './style.css'
import { animateSeal } from './seal'

document.querySelectorAll<SVGSVGElement>('.seal').forEach(animateSeal)
