import './reset.css'
import './style.css'
import { animateSeal } from './animatedSeal'

document.querySelectorAll<SVGSVGElement>('.seal').forEach(animateSeal)
