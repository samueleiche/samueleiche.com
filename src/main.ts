import './style.css'
import { animateSeal } from './seal'

document.querySelectorAll<SVGSVGElement>('.seal').forEach(animateSeal)
